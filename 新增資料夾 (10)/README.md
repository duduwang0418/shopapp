# 線上拍賣應用開發環境設置指南

## 📱 Flutter App 開發環境

### 專案結構
```
online_auction_app/
├── lib/
│   ├── main.dart                 # 應用入口
│   ├── pages/                    # 頁面
│   │   ├── home_page.dart
│   │   ├── login_page.dart
│   │   ├── auction_page.dart
│   │   ├── my_auctions_page.dart
│   │   └── profile_page.dart
│   ├── models/                   # 數據模型
│   │   ├── auction_item.dart
│   │   └── user.dart
│   ├── services/                 # 業務邏輯服務
│   │   ├── auth_service.dart
│   │   └── firestore_service.dart
│   └── widgets/                  # 可複用組件
├── assets/                       # 資源文件
│   ├── images/
│   └── icons/
└── pubspec.yaml                  # 依賴配置

```

### 快速開始

1. **安裝依賴**
   ```bash
   flutter pub get
   ```

2. **配置 Firebase**
   ```bash
   flutterfire configure
   ```
   - 選擇你的 Firebase 項目
   - 確保啟用 Authentication、Firestore、Storage

3. **運行 App**
   ```bash
   # 運行 iOS
   flutter run -d ios
   
   # 運行 Android
   flutter run -d android
   
   # 運行 Web
   flutter run -d chrome
   ```

### 核心功能
- ✅ 用戶認證 (Firebase Auth)
- ✅ 拍賣列表瀏覽
- ✅ 實時競價系統 (Firestore)
- ✅ 用戶資料管理
- ✅ 圖片上傳 (Firebase Storage)

---

## 🌐 React Web 應用開發環境

### 專案結構
```
web_app/
├── src/
│   ├── main.jsx                  # React 入口
│   ├── App.jsx                   # 主組件
│   ├── pages/                    # 頁面
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── AuctionsPage.jsx
│   │   ├── MyAuctionsPage.jsx
│   │   └── ProfilePage.jsx
│   ├── components/               # 可複用組件
│   │   ├── Navbar.jsx
│   │   └── AuctionCard.jsx
│   ├── services/                 # API 服務
│   │   ├── api.js
│   │   └── index.js
│   └── store/                    # 狀態管理 (Zustand)
│       └── index.js
├── index.html
├── package.json
├── vite.config.js
└── .env.example                  # 環境變數範例
```

### 快速開始

1. **進入 Web 應用目錄**
   ```bash
   cd web_app
   ```

2. **安裝依賴**
   ```bash
   npm install
   # 或使用 yarn
   yarn install
   ```

3. **配置環境變數**
   ```bash
   # 複製示例文件
   cp .env.example .env.local
   
   # 編輯 .env.local 並添加你的 API URL
   VITE_API_URL=http://localhost:5000/api
   ```

4. **開發模式運行**
   ```bash
   npm run dev
   ```
   應用將在 http://localhost:5173 打開

5. **生成生產構建**
   ```bash
   npm run build
   ```

### 核心功能
- ✅ 響應式設計 (Tailwind CSS)
- ✅ 路由管理 (React Router)
- ✅ 狀態管理 (Zustand)
- ✅ HTTP 客戶端 (Axios)
- ✅ 實時更新

---

## 🔧 開發工具

### 必要環境
- **Flutter**: 3.0 或以上 ([下載](https://flutter.dev))
- **Node.js**: 16 或以上 ([下載](https://nodejs.org))
- **Firebase 帳戶**: [註冊](https://firebase.google.com)

### 推薦編輯器
- **VS Code** + Flutter 擴展
- **Android Studio** (Android 開發)
- **Xcode** (iOS 開發)

### 常用命令

#### Flutter
```bash
# 檢查環境
flutter doctor

# 清理構建
flutter clean

# 升級 Flutter
flutter upgrade

# 分析代碼
flutter analyze
```

#### Web
```bash
# 運行開發服務器
npm run dev

# 構建生產版本
npm run build

# 預覽生產構建
npm run preview

# 代碼檢查
npm run lint
```

---

## 📦 依賴說明

### Flutter 依賴
| 套件 | 用途 |
|------|------|
| firebase_core | Firebase 初始化 |
| cloud_firestore | 數據庫 |
| firebase_auth | 認證系統 |
| firebase_storage | 文件存儲 |
| provider | 狀態管理 |
| image_picker | 圖片選擇 |
| cached_network_image | 圖片緩存 |

### React/Web 依賴
| 套件 | 用途 |
|------|------|
| react-router-dom | 路由管理 |
| axios | HTTP 客戶端 |
| zustand | 狀態管理 |
| tailwindcss | CSS 框架 |
| vite | 構建工具 |

---

## 🚀 部署指南

### Firebase 部署 (Flutter)
```bash
# 安裝 Firebase CLI
npm install -g firebase-tools

# 登入 Firebase
firebase login

# 部署
firebase deploy
```

### Web 部署
```bash
# 構建應用
npm run build

# 部署到 Firebase Hosting
firebase deploy --only hosting

# 或部署到 Vercel
npm install -g vercel
vercel
```

---

## 🔐 環境安全

1. **不要提交敏感信息**
   - API 密鑰
   - Firebase 配置
   - 認證令牌

2. **使用環境變數**
   ```bash
   # .env.local (不要提交到 Git)
   VITE_API_URL=xxx
   VITE_FIREBASE_KEY=xxx
   ```

3. **Git 忽略配置** (.gitignore 已包含)

---

## 📚 學習資源

- [Flutter 文檔](https://flutter.dev/docs)
- [React 文檔](https://react.dev)
- [Firebase 文檔](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite 文檔](https://vitejs.dev)

---

## 🐛 常見問題

### Flutter
**Q: 無法連接到 Firebase？**
A: 執行 `flutterfire configure` 重新配置

**Q: iOS 構建失敗？**
A: 執行 `cd ios && pod install && cd ..`

### Web
**Q: Port 5173 已被佔用？**
A: 修改 vite.config.js 中的 port 設置

**Q: API 請求出現 CORS 錯誤？**
A: 確保後端已配置 CORS 頭部

---

## 📞 支持

遇到問題？
1. 檢查官方文檔
2. 搜索已知問題
3. 在 GitHub Issues 提出問題

---

祝你開發愉快！🎉
