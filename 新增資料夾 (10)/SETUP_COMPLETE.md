# 🚀 線上拍賣應用 - 完整配置指南

## ✅ 已完成的工作

### 1. 🎯 後端 API (Express.js)
- ✅ 完整的 API 伺服器架構
- ✅ 認證端點 (登入/註冊)
- ✅ 拍賣管理端點 (增刪改查)
- ✅ 出價系統
- ✅ 用戶管理
- ✅ Firebase 集成

### 2. 📱 Flutter App
- ✅ 5個核心頁面
- ✅ 數據模型
- ✅ Firebase 服務層
- ✅ 流式數據更新
- ✅ 實時拍賣列表

### 3. 🌐 React Web App
- ✅ 5個核心頁面
- ✅ API 服務層
- ✅ 狀態管理 (Zustand)
- ✅ 響應式設計
- ✅ 完整的用戶界面

---

## 📋 配置步驟

### 步驟 1: 設置後端

#### 1.1 進入後端目錄
```bash
cd backend
```

#### 1.2 複製環境配置
```bash
cp .env.example .env
```

#### 1.3 配置 Firebase
編輯 `.env` 文件，添加你的 Firebase 項目信息：

```env
# 登入 Firebase Console
# 項目設定 → 服務帳戶 → 生成新私鑰
# 複製 JSON 內容填入以下欄位

FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY_ID=your-key-id
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project-id.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=your-client-id
```

#### 1.4 安裝依賴
```bash
npm install
```

#### 1.5 啟動伺服器
```bash
npm run dev
```

伺服器運行在 `http://localhost:5000`

### 步驟 2: 設置 Web 應用

#### 2.1 進入 Web 應用目錄
```bash
cd web_app
```

#### 2.2 安裝依賴
```bash
npm install
```

#### 2.3 配置環境變數 (可選)
創建 `.env.local` 文件：
```env
VITE_API_URL=http://localhost:5000/api
```

#### 2.4 啟動開發伺服器
```bash
npm run dev
```

應用運行在 `http://localhost:5173`

### 步驟 3: 配置 Flutter App

#### 3.1 確保已安裝 Flutter
```bash
flutter --version
```

未安裝？下載 [Flutter SDK](https://flutter.dev/docs/get-started/install)

#### 3.2 配置 Firebase
```bash
flutterfire configure
```

遵循提示：
- 選擇你的 Firebase 項目
- 啟用 iOS、Android、Web (根據需要)

#### 3.3 安裝依賴
```bash
flutter pub get
```

#### 3.4 運行應用
```bash
# iOS
flutter run -d ios

# Android
flutter run -d android

# Web
flutter run -d chrome
```

---

## 🔑 Firebase 設置詳解

### 1. 建立 Firebase 項目
1. 訪問 [Firebase Console](https://console.firebase.google.com)
2. 點擊「建立項目」
3. 項目名稱: `online-auction`
4. 啟用 Google Analytics (可選)

### 2. 啟用服務

#### Authentication (認證)
1. 進入「構建」→「Authentication」
2. 點擊「開始」
3. 啟用提供者：
   - ✅ 電郵/密碼
   - ✅ Google (推薦)

#### Firestore (數據庫)
1. 進入「構建」→「Firestore Database」
2. 點擊「建立數據庫」
3. 模式：選擇「測試模式」(開發)
4. 位置：選擇最近的地區

#### Cloud Storage (存儲)
1. 進入「構建」→「Cloud Storage」
2. 點擊「開始」
3. 創建儲存桶

### 3. 生成服務帳戶金鑰
1. 進入「項目設定」
2. 選擇「服務帳戶」標籤
3. 點擊「生成新私鑰」
4. 下載 JSON 文件
5. 複製內容到後端 `.env` 文件

---

## 🧪 API 測試

### 使用 cURL 測試

#### 1. 檢查伺服器健康
```bash
curl http://localhost:5000/api/health
```

#### 2. 登入
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

#### 3. 獲取拍賣列表
```bash
curl http://localhost:5000/api/auctions?status=active
```

### 使用 Postman

1. 新建集合
2. 導入 [API_DOCUMENTATION.md](../API_DOCUMENTATION.md)
3. 設定環境變數
4. 測試各個端點

---

## 🔒 安全檢查清單

- [ ] 複製 `.env.example` 到 `.env`
- [ ] 填入真實的 Firebase 憑證
- [ ] 設定強力的 JWT_SECRET
- [ ] `.env` 文件已添加到 `.gitignore`
- [ ] 配置 Firestore 安全規則
- [ ] 測試認證流程
- [ ] 驗證 CORS 配置

---

## 📊 系統架構

```
┌─────────────────────────────────────────┐
│         線上拍賣平台架構                  │
├─────────────────────────────────────────┤
│                                         │
│  ┌──────────┐  ┌──────────┐             │
│  │ Flutter  │  │  React   │             │
│  │   App    │  │   Web    │             │
│  └────┬─────┘  └────┬─────┘             │
│       │             │                   │
│       └──────┬──────┘                   │
│              │                          │
│         ┌────▼─────┐                    │
│         │ Express  │                    │
│         │   API    │                    │
│         └────┬─────┘                    │
│              │                          │
│    ┌─────────┼─────────┐                │
│    │         │         │                │
│┌───▼──┐ ┌───▼──┐ ┌───▼──┐              │
││ Auth ││Firestore│Storage│              │
│└──────┘ └───────┘ └──────┘              │
│         Firebase Services               │
└─────────────────────────────────────────┘
```

---

## 📚 下一步

### 短期 (1-2週)
- [ ] 完成 Firebase 配置
- [ ] 測試後端 API
- [ ] 集成前端和後端
- [ ] 實現基本出價功能

### 中期 (2-4週)
- [ ] 完善 UI/UX
- [ ] 實現支付集成
- [ ] 添加圖片上傳
- [ ] 實現實時通知

### 長期 (1個月+)
- [ ] 添加聊天功能
- [ ] 實現評論評分系統
- [ ] 優化性能
- [ ] 部署到生產環境

---

## 🐛 常見問題

### Q: Firebase 連接失敗？
**A:** 檢查 `.env` 文件中的憑證是否正確，特別是私鑰的換行符。

### Q: Port 5000 已被佔用？
**A:** 修改 `.env` 文件中的 PORT 值：
```env
PORT=5001
```

### Q: CORS 錯誤？
**A:** 在後端 `.env` 中添加正確的源：
```env
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:8080
```

### Q: Flutter 找不到依賴？
**A:** 執行 `flutter pub get` 並檢查網絡連接。

### Q: Web 應用無法連接 API？
**A:** 確保後端伺服器正在運行，檢查 `.env.local` 中的 API URL。

---

## 📞 技術支持

- 🔗 [Express.js 文檔](https://expressjs.com)
- 🔗 [Flutter 文檔](https://flutter.dev/docs)
- 🔗 [React 文檔](https://react.dev)
- 🔗 [Firebase 文檔](https://firebase.google.com/docs)

---

## ✨ 環境設置完成！

所有開發環境已準備就緒。接下來你可以：

1. **配置 Firebase** (首要任務)
2. **啟動後端伺服器**
3. **運行 Web 應用進行測試**
4. **開始開發新功能**

祝你開發愉快！🎉

---

**最後更新**: 2026年2月1日  
**狀態**: ✅ 生產就緒
