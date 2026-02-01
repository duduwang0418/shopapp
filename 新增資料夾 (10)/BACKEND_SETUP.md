# 線上拍賣應用 - 後端 API 伺服器設置

> 本指南針對後端開發人員

## 技術棧推薦

### 選項 1: Node.js + Express (推薦)
```bash
# 初始化項目
mkdir backend
cd backend
npm init -y

# 安裝依賴
npm install express cors firebase-admin dotenv axios bcryptjs jsonwebtoken
npm install --save-dev nodemon
```

### 選項 2: Python + Flask
```bash
python -m venv venv
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate      # Windows

pip install flask flask-cors firebase-admin python-dotenv
```

### 選項 3: Go + Gin
```bash
go mod init online-auction-api
go get -u github.com/gin-gonic/gin
go get -u firebase.google.com/go/v4
```

---

## Firebase 設置

### 1. 創建 Firebase 項目
1. 訪問 [Firebase Console](https://console.firebase.google.com)
2. 點擊「創建項目」
3. 填入項目名稱「線上拍賣」
4. 啟用 Google Analytics (可選)

### 2. 配置服務
進入「構建」部分，啟用以下服務：

#### Authentication
- 啟用「電郵/密碼」登入方式
- 啟用「Google」登入 (可選)

#### Firestore Database
- 建立數據庫
- 選擇「測試模式」(開發)
- 選擇最近的地區

#### Cloud Storage
- 建立儲存桶
- 用於保存拍賣圖片

### 3. 服務帳戶金鑰
1. 進入「項目設置」
2. 點擊「服務帳戶」標籤
3. 點擊「生成新私鑰」
4. 保存 JSON 文件為 `serviceAccountKey.json`

---

## 數據庫結構

### Firestore Collections

#### users (用戶集合)
```javascript
users/{userId}
{
  email: string,
  username: string,
  photoUrl: string,
  rating: number,
  reviewCount: number,
  createdAt: timestamp,
  updatedAt: timestamp,
  totalBids: number,
  totalSold: number,
  paymentMethod: string
}
```

#### auctions (拍賣集合)
```javascript
auctions/{auctionId}
{
  title: string,
  description: string,
  category: string,
  startPrice: number,
  currentPrice: number,
  imageUrl: string,
  imageUrls: array,
  sellerId: string,
  sellerName: string,
  startTime: timestamp,
  endTime: timestamp,
  status: enum('active', 'ended', 'sold'),
  totalBids: number,
  highestBidderId: string,
  highestBidderName: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

#### bids (出價記錄)
```javascript
auctions/{auctionId}/bids/{bidId}
{
  bidderId: string,
  bidderName: string,
  amount: number,
  timestamp: timestamp
}
```

#### transactions (交易記錄)
```javascript
transactions/{transactionId}
{
  auctionId: string,
  buyerId: string,
  sellerId: string,
  amount: number,
  status: enum('pending', 'completed', 'failed'),
  paymentMethod: string,
  createdAt: timestamp,
  completedAt: timestamp
}
```

#### reviews (評論)
```javascript
reviews/{reviewId}
{
  fromUserId: string,
  toUserId: string,
  auctionId: string,
  rating: number,
  comment: string,
  createdAt: timestamp
}
```

---

## 環境配置

### .env 檔案
```env
# Firebase
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY_ID=xxx
FIREBASE_PRIVATE_KEY=xxx
FIREBASE_CLIENT_EMAIL=xxx@iam.gserviceaccount.com
FIREBASE_CLIENT_ID=xxx
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token

# 伺服器
PORT=5000
NODE_ENV=development
JWT_SECRET=your-secret-key-here

# 支付 (可選)
STRIPE_SECRET_KEY=sk_test_xxx

# 郵件服務 (可選)
SENDGRID_API_KEY=SG.xxx
```

---

## API 實現範例

### Express.js 基礎示例

```javascript
// backend/server.js
const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// 中間件
app.use(cors());
app.use(express.json());

// 初始化 Firebase
admin.initializeApp({
  credential: admin.credential.cert(require('./serviceAccountKey.json')),
  databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`
});

const db = admin.firestore();
const auth = admin.auth();

// 認證中間件
const authenticate = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decodedToken = await auth.verifyIdToken(token);
    req.userId = decodedToken.uid;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// 登入端點
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const userRecord = await auth.getUserByEmail(email);
    
    // 使用自定義令牌或返回訊息讓客戶端使用 Firebase SDK
    const token = await auth.createCustomToken(userRecord.uid);
    
    res.json({ token, user: { id: userRecord.uid, email: userRecord.email } });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
});

// 獲取所有拍賣
app.get('/api/auctions', async (req, res) => {
  try {
    const { status = 'active', limit = 20, offset = 0 } = req.query;
    
    let query = db.collection('auctions');
    
    if (status) {
      query = query.where('status', '==', status);
    }
    
    const snapshot = await query
      .orderBy('createdAt', 'desc')
      .limit(parseInt(limit))
      .offset(parseInt(offset))
      .get();
    
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json({ data, total: data.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 出價
app.post('/api/auctions/:id/bid', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;
    const userId = req.userId;
    
    const auctionRef = db.collection('auctions').doc(id);
    const auctionDoc = await auctionRef.get();
    
    if (!auctionDoc.exists) {
      return res.status(404).json({ error: 'Auction not found' });
    }
    
    const auctionData = auctionDoc.data();
    
    if (amount <= auctionData.currentPrice) {
      return res.status(400).json({ error: 'Bid must be higher than current price' });
    }
    
    // 保存出價
    const bidRef = auctionRef.collection('bids').doc();
    await bidRef.set({
      bidderId: userId,
      amount: amount,
      timestamp: admin.firestore.FieldValue.serverTimestamp()
    });
    
    // 更新拍賣當前價格
    await auctionRef.update({
      currentPrice: amount,
      highestBidderId: userId,
      totalBids: admin.firestore.FieldValue.increment(1)
    });
    
    res.json({
      success: true,
      newCurrentPrice: amount,
      totalBids: auctionData.totalBids + 1
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 啟動伺服器
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

## 部署

### Firebase Functions (推薦)
```bash
npm install -g firebase-tools
firebase login
firebase init functions
# 部署業務邏輯到 Cloud Functions
firebase deploy --only functions
```

### 傳統伺服器部署
```bash
# Heroku
npm install -g heroku
heroku login
heroku create your-app-name
git push heroku main

# Google Cloud Run
gcloud run deploy online-auction-api --source .
```

---

## 監控和日誌

### Firebase 控制台
- 監控讀寫次數
- 檢查實時日誌
- 分析數據庫性能

### Google Cloud Logging
```bash
gcloud logging read "resource.type=cloud_function" --limit 50
```

---

## 安全最佳實踐

1. **Firestore 安全規則**
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // 用戶資料 - 只允許自己查看
       match /users/{userId} {
         allow read: if request.auth.uid == userId;
         allow write: if request.auth.uid == userId;
       }
       
       // 拍賣 - 公開讀取
       match /auctions/{auctionId} {
         allow read: if true;
         allow create: if request.auth != null;
         allow update, delete: if request.auth.uid == resource.data.sellerId;
       }
     }
   }
   ```

2. **API 密鑰保護**
   - 永遠不要暴露 serviceAccountKey.json
   - 使用環境變數

3. **速率限制**
   - 實施 API 速率限制以防止濫用

4. **輸入驗證**
   - 驗證所有用戶輸入
   - 使用 joi 或 yup 進行模式驗證

---

準備好開始後端開發了嗎？ 🚀
