const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// 中間件
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS 配置
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000').split(',');
app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

// Firebase 初始化
try {
  if (process.env.FIREBASE_PROJECT_ID && 
      process.env.FIREBASE_PRIVATE_KEY && 
      process.env.FIREBASE_CLIENT_EMAIL) {
    
    const serviceAccount = {
      type: "service_account",
      project_id: process.env.FIREBASE_PROJECT_ID,
      private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
      private_key: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      client_email: process.env.FIREBASE_CLIENT_EMAIL,
      client_id: process.env.FIREBASE_CLIENT_ID,
      auth_uri: process.env.FIREBASE_AUTH_URI,
      token_uri: process.env.FIREBASE_TOKEN_URI,
    };

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });

    console.log('✅ Firebase 初始化成功');
  } else {
    console.log('⚠️  Firebase 配置未完成 - 使用模擬模式');
  }
} catch (error) {
  console.log('⚠️  Firebase 初始化失敗:', error.message);
}

const db = admin.firestore();
const auth = admin.auth();

// ==================== 認證中間件 ====================
const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ 
        error: { 
          code: 'NO_TOKEN', 
          message: '未提供認證令牌' 
        } 
      });
    }

    const decodedToken = await auth.verifyIdToken(token);
    req.userId = decodedToken.uid;
    req.userEmail = decodedToken.email;
    next();
  } catch (error) {
    return res.status(401).json({ 
      error: { 
        code: 'INVALID_TOKEN', 
        message: '無效的認證令牌' 
      } 
    });
  }
};

// ==================== 健康檢查 ====================
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ==================== 認證端點 ====================

// 登入
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        error: { code: 'INVALID_INPUT', message: '缺少電郵或密碼' } 
      });
    }

    // 在實際應用中，使用 Firebase Auth REST API 或客戶端 SDK
    // 這裡簡化為使用自定義令牌
    try {
      const user = await auth.getUserByEmail(email);
      const customToken = await auth.createCustomToken(user.uid);
      
      res.json({ 
        token: customToken, 
        user: { 
          id: user.uid, 
          email: user.email,
          displayName: user.displayName || 'User'
        } 
      });
    } catch (authError) {
      return res.status(401).json({ 
        error: { code: 'AUTH_FAILED', message: '認證失敗' } 
      });
    }
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// 註冊
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, username } = req.body;

    if (!email || !password || !username) {
      return res.status(400).json({ 
        error: { code: 'INVALID_INPUT', message: '缺少必要信息' } 
      });
    }

    try {
      const user = await auth.createUser({
        email: email,
        password: password,
        displayName: username
      });

      // 保存用戶資料到 Firestore
      await db.collection('users').doc(user.uid).set({
        email: email,
        username: username,
        rating: 5.0,
        reviewCount: 0,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        totalBids: 0,
        totalSold: 0
      });

      const customToken = await auth.createCustomToken(user.uid);

      res.status(201).json({ 
        token: customToken, 
        user: { 
          id: user.uid, 
          email: user.email, 
          username: username 
        } 
      });
    } catch (authError) {
      if (authError.code === 'auth/email-already-exists') {
        return res.status(409).json({ 
          error: { code: 'EMAIL_EXISTS', message: '電郵已被註冊' } 
        });
      }
      throw authError;
    }
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// 獲取當前用戶
app.get('/api/auth/me', authenticate, async (req, res) => {
  try {
    const userDoc = await db.collection('users').doc(req.userId).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ 
        error: { code: 'NOT_FOUND', message: '用戶不存在' } 
      });
    }

    res.json({ 
      id: req.userId, 
      ...userDoc.data() 
    });
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// ==================== 拍賣端點 ====================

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

    const auctions = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.(),
      endTime: doc.data().endTime?.toDate?.(),
      updatedAt: doc.data().updatedAt?.toDate?.()
    }));

    res.json({ 
      data: auctions, 
      total: auctions.length,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// 獲取單個拍賣
app.get('/api/auctions/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const auctionDoc = await db.collection('auctions').doc(id).get();

    if (!auctionDoc.exists) {
      return res.status(404).json({ 
        error: { code: 'NOT_FOUND', message: '拍賣不存在' } 
      });
    }

    const auctionData = auctionDoc.data();
    
    // 獲取出價記錄
    const bidsSnapshot = await db
      .collection('auctions')
      .doc(id)
      .collection('bids')
      .orderBy('timestamp', 'desc')
      .limit(10)
      .get();

    const bidHistory = bidsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate?.()
    }));

    res.json({
      id: id,
      ...auctionData,
      createdAt: auctionData.createdAt?.toDate?.(),
      endTime: auctionData.endTime?.toDate?.(),
      updatedAt: auctionData.updatedAt?.toDate?.(),
      bidHistory: bidHistory
    });
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// 建立拍賣
app.post('/api/auctions', authenticate, async (req, res) => {
  try {
    const { title, description, startPrice, endTime, imageUrl } = req.body;

    if (!title || !startPrice || !endTime) {
      return res.status(400).json({ 
        error: { code: 'INVALID_INPUT', message: '缺少必要信息' } 
      });
    }

    const auctionRef = db.collection('auctions').doc();
    const auctionData = {
      title: title,
      description: description || '',
      startPrice: parseFloat(startPrice),
      currentPrice: parseFloat(startPrice),
      imageUrl: imageUrl || '',
      sellerId: req.userId,
      sellerEmail: req.userEmail,
      endTime: new Date(endTime),
      status: 'active',
      totalBids: 0,
      highestBidderId: null,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };

    await auctionRef.set(auctionData);

    res.status(201).json({
      id: auctionRef.id,
      ...auctionData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// 更新拍賣
app.put('/api/auctions/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const auctionRef = db.collection('auctions').doc(id);
    const auctionDoc = await auctionRef.get();

    if (!auctionDoc.exists) {
      return res.status(404).json({ 
        error: { code: 'NOT_FOUND', message: '拍賣不存在' } 
      });
    }

    // 檢查是否為賣家
    if (auctionDoc.data().sellerId !== req.userId) {
      return res.status(403).json({ 
        error: { code: 'FORBIDDEN', message: '無權限修改此拍賣' } 
      });
    }

    const updateData = {
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };

    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (status) updateData.status = status;

    await auctionRef.update(updateData);

    const updatedDoc = await auctionRef.get();
    res.json({
      id: id,
      ...updatedDoc.data(),
      createdAt: updatedDoc.data().createdAt?.toDate?.(),
      endTime: updatedDoc.data().endTime?.toDate?.(),
      updatedAt: updatedDoc.data().updatedAt?.toDate?.()
    });
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// 刪除拍賣
app.delete('/api/auctions/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const auctionRef = db.collection('auctions').doc(id);
    const auctionDoc = await auctionRef.get();

    if (!auctionDoc.exists) {
      return res.status(404).json({ 
        error: { code: 'NOT_FOUND', message: '拍賣不存在' } 
      });
    }

    // 檢查是否為賣家
    if (auctionDoc.data().sellerId !== req.userId) {
      return res.status(403).json({ 
        error: { code: 'FORBIDDEN', message: '無權限刪除此拍賣' } 
      });
    }

    await auctionRef.delete();

    res.json({ 
      success: true, 
      message: '拍賣已刪除' 
    });
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// ==================== 出價端點 ====================

// 出價
app.post('/api/auctions/:id/bid', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ 
        error: { code: 'INVALID_INPUT', message: '無效的出價金額' } 
      });
    }

    const auctionRef = db.collection('auctions').doc(id);
    const auctionDoc = await auctionRef.get();

    if (!auctionDoc.exists) {
      return res.status(404).json({ 
        error: { code: 'NOT_FOUND', message: '拍賣不存在' } 
      });
    }

    const auctionData = auctionDoc.data();

    // 檢查拍賣是否仍在進行中
    if (auctionData.status !== 'active') {
      return res.status(400).json({ 
        error: { code: 'AUCTION_ENDED', message: '拍賣已結束' } 
      });
    }

    // 檢查出價是否高於當前價格
    if (amount <= auctionData.currentPrice) {
      return res.status(400).json({ 
        error: { 
          code: 'BID_TOO_LOW', 
          message: `出價必須高於 $${auctionData.currentPrice}` 
        } 
      });
    }

    // 保存出價
    const bidRef = auctionRef.collection('bids').doc();
    await bidRef.set({
      bidderId: req.userId,
      bidderEmail: req.userEmail,
      amount: parseFloat(amount),
      timestamp: admin.firestore.FieldValue.serverTimestamp()
    });

    // 更新拍賣當前價格
    await auctionRef.update({
      currentPrice: parseFloat(amount),
      highestBidderId: req.userId,
      highestBidderEmail: req.userEmail,
      totalBids: admin.firestore.FieldValue.increment(1),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    res.json({
      success: true,
      message: '出價成功',
      newCurrentPrice: parseFloat(amount),
      totalBids: auctionData.totalBids + 1
    });
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// 獲取出價歷史
app.get('/api/auctions/:id/bids', async (req, res) => {
  try {
    const { id } = req.params;

    const bidsSnapshot = await db
      .collection('auctions')
      .doc(id)
      .collection('bids')
      .orderBy('timestamp', 'desc')
      .get();

    const bids = bidsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate?.()
    }));

    res.json({ data: bids });
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// ==================== 用戶端點 ====================

// 獲取用戶資料
app.get('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userDoc = await db.collection('users').doc(id).get();

    if (!userDoc.exists) {
      return res.status(404).json({ 
        error: { code: 'NOT_FOUND', message: '用戶不存在' } 
      });
    }

    res.json({
      id: id,
      ...userDoc.data(),
      createdAt: userDoc.data().createdAt?.toDate?.()
    });
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// 更新用戶資料
app.put('/api/users/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;

    // 只允許用戶更新自己的資料
    if (id !== req.userId) {
      return res.status(403).json({ 
        error: { code: 'FORBIDDEN', message: '無權限修改他人資料' } 
      });
    }

    const { username, email, photoUrl } = req.body;
    const updateData = {};

    if (username) updateData.username = username;
    if (email) updateData.email = email;
    if (photoUrl) updateData.photoUrl = photoUrl;

    const userRef = db.collection('users').doc(id);
    await userRef.update(updateData);

    const updatedDoc = await userRef.get();
    res.json({
      id: id,
      ...updatedDoc.data(),
      createdAt: updatedDoc.data().createdAt?.toDate?.()
    });
  } catch (error) {
    res.status(500).json({ 
      error: { code: 'SERVER_ERROR', message: error.message } 
    });
  }
});

// ==================== 錯誤處理 ====================
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: { 
      code: 'SERVER_ERROR', 
      message: process.env.NODE_ENV === 'development' ? err.message : '服務器錯誤' 
    } 
  });
});

// 未找到路由
app.use((req, res) => {
  res.status(404).json({ 
    error: { code: 'NOT_FOUND', message: '端點不存在' } 
  });
});

// ==================== 啟動伺服器 ====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   線上拍賣 API 伺服器                   ║
╠════════════════════════════════════════╣
║  🚀 伺服器運行在 http://localhost:${PORT}   ║
║  📚 API 文檔: /api/docs               ║
║  🔍 健康檢查: /api/health             ║
╚════════════════════════════════════════╝
  `);
});

module.exports = app;
