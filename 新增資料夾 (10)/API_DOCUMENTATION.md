# 線上拍賣應用 - API 文檔

## 基礎信息
- **基礎 URL**: `http://localhost:5000/api`
- **認證**: Bearer Token (JWT)
- **內容類型**: application/json

---

## 認證端點

### 登入
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response 200:
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "username": "username"
  }
}
```

### 註冊
```
POST /auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "username": "username"
}

Response 201:
{
  "token": "jwt_token_here",
  "user": { ... }
}
```

### 獲取當前用戶
```
GET /auth/me
Authorization: Bearer {token}

Response 200:
{
  "id": "user_id",
  "email": "user@example.com",
  "username": "username",
  "rating": 4.8,
  "reviewCount": 127
}
```

---

## 拍賣端點

### 獲取拍賣列表
```
GET /auctions?status=active&limit=20&offset=0
Authorization: Bearer {token}

Response 200:
{
  "data": [
    {
      "id": "auction_id",
      "title": "古董手錶",
      "description": "描述...",
      "startPrice": 1000,
      "currentPrice": 5000,
      "imageUrl": "https://...",
      "endTime": "2024-02-15T10:30:00Z",
      "sellerId": "seller_id",
      "totalBids": 12,
      "status": "active"
    }
  ],
  "total": 100
}
```

### 獲取單個拍賣
```
GET /auctions/{id}
Authorization: Bearer {token}

Response 200:
{
  "id": "auction_id",
  "title": "古董手錶",
  ...
  "bidHistory": [
    {
      "bidderId": "bidder_id",
      "amount": 4500,
      "timestamp": "2024-02-15T08:30:00Z"
    }
  ]
}
```

### 建立拍賣
```
POST /auctions
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "古董手錶",
  "description": "詳細描述...",
  "startPrice": 1000,
  "endTime": "2024-02-15T10:30:00Z",
  "imageUrl": "https://..."
}

Response 201:
{
  "id": "new_auction_id",
  "title": "古董手錶",
  ...
}
```

### 出價
```
POST /auctions/{id}/bid
Authorization: Bearer {token}
Content-Type: application/json

{
  "amount": 5500
}

Response 200:
{
  "success": true,
  "newCurrentPrice": 5500,
  "totalBids": 13
}
```

---

## 用戶端點

### 獲取用戶資料
```
GET /users/{id}

Response 200:
{
  "id": "user_id",
  "username": "username",
  "email": "user@example.com",
  "rating": 4.8,
  "reviewCount": 127,
  "createdAt": "2023-01-15T10:30:00Z"
}
```

### 更新用戶資料
```
PUT /users/me
Authorization: Bearer {token}
Content-Type: application/json

{
  "username": "newusername",
  "email": "newemail@example.com"
}

Response 200:
{
  "id": "user_id",
  "username": "newusername",
  ...
}
```

---

## 錯誤響應

```json
{
  "error": {
    "code": "INVALID_EMAIL",
    "message": "Invalid email format",
    "timestamp": "2024-02-15T10:30:00Z"
  }
}
```

### 常見錯誤碼
| 代碼 | HTTP | 說明 |
|------|------|------|
| INVALID_EMAIL | 400 | 無效的電郵格式 |
| WEAK_PASSWORD | 400 | 密碼過弱 |
| EMAIL_ALREADY_EXISTS | 409 | 電郵已被註冊 |
| UNAUTHORIZED | 401 | 未授權 |
| FORBIDDEN | 403 | 禁止訪問 |
| NOT_FOUND | 404 | 資源不存在 |
| INTERNAL_ERROR | 500 | 服務器錯誤 |

---

## 速率限制
- **登入**: 5 次/分鐘
- **API 調用**: 100 次/分鐘
- **文件上傳**: 10 MB/檔案

---

## 示例代碼

### JavaScript/Fetch
```javascript
// 登入
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'password123'
  })
})

const { token } = await response.json()
localStorage.setItem('authToken', token)
```

### Dart/Flutter
```dart
final response = await http.post(
  Uri.parse('http://localhost:5000/api/auth/login'),
  headers: {'Content-Type': 'application/json'},
  body: jsonEncode({
    'email': 'user@example.com',
    'password': 'password123'
  }),
)
```

---

更新於: 2024-02-15
