# 後端開發說明

## 🚀 快速開始

### 1. 複製環境配置
```bash
cd backend
cp .env.example .env
```

### 2. 配置 Firebase 憑證
編輯 `.env` 文件並添加你的 Firebase 項目信息：
- 登入 Firebase Console
- 項目設定 → 服務帳戶 → 生成新私鑰
- 複製 JSON 內容到 .env

### 3. 安裝依賴
```bash
npm install
```

### 4. 開發模式運行
```bash
npm run dev
```

伺服器將運行在 `http://localhost:5000`

---

## 📋 API 端點概覽

### 認證
- `POST /api/auth/login` - 用戶登入
- `POST /api/auth/signup` - 用戶註冊
- `GET /api/auth/me` - 獲取當前用戶 (需要認證)

### 拍賣
- `GET /api/auctions` - 獲取拍賣列表
- `GET /api/auctions/:id` - 獲取拍賣詳情
- `POST /api/auctions` - 建立新拍賣 (需要認證)
- `PUT /api/auctions/:id` - 更新拍賣 (需要認證)
- `DELETE /api/auctions/:id` - 刪除拍賣 (需要認證)

### 出價
- `POST /api/auctions/:id/bid` - 進行出價 (需要認證)
- `GET /api/auctions/:id/bids` - 獲取出價歷史

### 用戶
- `GET /api/users/:id` - 獲取用戶資料
- `PUT /api/users/:id` - 更新用戶資料 (需要認證)

---

## 🔧 環境變數說明

| 變數 | 說明 |
|------|------|
| PORT | 伺服器端口 (默認 5000) |
| NODE_ENV | 開發環境 (development/production) |
| JWT_SECRET | JWT 密鑰 (用於令牌簽名) |
| FIREBASE_PROJECT_ID | Firebase 項目 ID |
| FIREBASE_PRIVATE_KEY | Firebase 私鑰 |
| FIREBASE_CLIENT_EMAIL | Firebase 客戶端郵箱 |
| ALLOWED_ORIGINS | CORS 允許的源 |

---

## 📚 Firestore 數據庫結構

已在 BACKEND_SETUP.md 中詳細說明

---

## 🧪 測試 API

### 使用 cURL

```bash
# 檢查伺服器健康狀態
curl http://localhost:5000/api/health

# 獲取拍賣列表
curl http://localhost:5000/api/auctions

# 建立拍賣 (需要令牌)
curl -X POST http://localhost:5000/api/auctions \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "古董手錶",
    "description": "1950年代瑞士手錶",
    "startPrice": 1000,
    "endTime": "2024-02-20T10:00:00Z",
    "imageUrl": "https://..."
  }'
```

### 使用 Postman
1. 導入 [API_DOCUMENTATION.md](../API_DOCUMENTATION.md)
2. 設定 Authorization Bearer Token
3. 測試各個端點

---

## 🔒 安全建議

1. **環境變數**
   - 永遠不要提交 .env 文件到 Git
   - 使用強力的 JWT_SECRET

2. **Firebase 安全規則**
   - 配置 Firestore 安全規則 (見 BACKEND_SETUP.md)
   - 限制認證用戶的數據訪問

3. **速率限制**
   - 實施 API 速率限制
   - 防止暴力攻擊

4. **輸入驗證**
   - 驗證所有用戶輸入
   - 使用數據類型檢查

---

## 📖 進一步閱讀

- [Express.js 文檔](https://expressjs.com)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)
- [REST API 最佳實踐](https://www.rfc-editor.org/rfc/rfc7231)

---

## 🐛 常見問題

**Q: Firebase 連接失敗？**
A: 檢查 .env 文件中的 Firebase 憑證是否正確，特別是私鑰的換行符。

**Q: Port 5000 已被佔用？**
A: 修改 .env 文件中的 PORT 值或關閉佔用該端口的程序。

**Q: CORS 錯誤？**
A: 確保在 .env 中配置了正確的 ALLOWED_ORIGINS。

---

準備好開始了嗎？運行 `npm run dev` 開始開發！ 🚀
