# API文檔

## 基礎信息

- 基礎URL: `http://localhost:8000/api`
- 認證方式: Bearer Token (JWT)
- 內容類型: `application/json`

## 認證相關

### 註冊
```http
POST /auth/register
Content-Type: application/json

{
  "username": "user123",
  "email": "user@example.com",
  "password": "password123",
  "full_name": "張三"
}
```

### 登錄
```http
POST /auth/login
Content-Type: application/x-www-form-urlencoded

username=user123&password=password123
```

響應：
```json
{
  "access_token": "eyJhbGc...",
  "token_type": "bearer"
}
```

### 獲取用戶信息
```http
GET /auth/me
Authorization: Bearer {token}
```

## 交易相關

### 下單
```http
POST /trading/orders
Authorization: Bearer {token}
Content-Type: application/json

{
  "symbol": "2330",
  "product_type": "stock",
  "order_type": "limit",
  "side": "buy",
  "quantity": 1000,
  "price": 595.0
}
```

### 查詢訂單
```http
GET /trading/orders?status=pending&symbol=2330
Authorization: Bearer {token}
```

### 取消訂單
```http
POST /trading/orders/{order_id}/cancel
Authorization: Bearer {token}
```

### 查詢持倉
```http
GET /trading/positions
Authorization: Bearer {token}
```

### 查詢賬戶信息
```http
GET /trading/account
Authorization: Bearer {token}
```

## 行情相關

### 獲取即時報價
```http
GET /market/quote/{symbol}
Authorization: Bearer {token}
```

### 獲取多個報價
```http
GET /market/quotes?symbols=2330,2317,2454
Authorization: Bearer {token}
```

### 獲取K線數據
```http
POST /market/klines
Authorization: Bearer {token}
Content-Type: application/json

{
  "symbol": "2330",
  "timeframe": "1d",
  "start_date": "2024-01-01",
  "end_date": "2024-12-31"
}
```

### 獲取五檔報價
```http
GET /market/depth/{symbol}
Authorization: Bearer {token}
```

## 投資組合相關

### 獲取持倉列表
```http
GET /portfolio/positions
Authorization: Bearer {token}
```

### 獲取投資組合摘要
```http
GET /portfolio/summary
Authorization: Bearer {token}
```

### 獲取投資績效
```http
GET /portfolio/performance?period=1m
Authorization: Bearer {token}
```

參數：
- period: 1d, 1w, 1m, 3m, 1y, all

### 獲取資產配置
```http
GET /portfolio/allocation
Authorization: Bearer {token}
```

### 獲取風險指標
```http
GET /portfolio/risk
Authorization: Bearer {token}
```

## 策略相關

### 創建策略
```http
POST /strategy/
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "均線策略",
  "description": "簡單的均線交叉策略",
  "code": "def strategy():\n    pass",
  "parameters": {
    "fast_period": 5,
    "slow_period": 20
  }
}
```

### 獲取策略列表
```http
GET /strategy/
Authorization: Bearer {token}
```

### 運行回測
```http
POST /strategy/{strategy_id}/backtest
Authorization: Bearer {token}
Content-Type: application/json

{
  "strategy_id": 1,
  "symbol": "2330",
  "start_date": "2023-01-01",
  "end_date": "2023-12-31",
  "initial_capital": 1000000
}
```

### 啓動策略
```http
POST /strategy/{strategy_id}/activate
Authorization: Bearer {token}
```

### 停止策略
```http
POST /strategy/{strategy_id}/deactivate
Authorization: Bearer {token}
```

## 警報相關

### 創建警報
```http
POST /alerts/
Authorization: Bearer {token}
Content-Type: application/json

{
  "symbol": "2330",
  "condition": ">",
  "target_price": 600.0,
  "message": "臺積電突破600元"
}
```

### 獲取警報列表
```http
GET /alerts/?is_active=true
Authorization: Bearer {token}
```

### 刪除警報
```http
DELETE /alerts/{alert_id}
Authorization: Bearer {token}
```

## 新聞相關

### 獲取新聞列表
```http
GET /news/?symbol=2330&limit=20
Authorization: Bearer {token}
```

### 搜索新聞
```http
GET /news/search/?keyword=臺積電&limit=20
Authorization: Bearer {token}
```

## 錯誤碼

| 狀態碼 | 說明 |
|--------|------|
| 200 | 成功 |
| 201 | 創建成功 |
| 400 | 請求參數錯誤 |
| 401 | 未認證 |
| 403 | 無權限 |
| 404 | 資源不存在 |
| 500 | 服務器錯誤 |

## WebSocket連接

### 訂閱即時行情
```javascript
import io from 'socket.io-client'

const socket = io('ws://localhost:8001')

// 訂閱股票報價
socket.emit('subscribe', { symbols: ['2330', '2317'] })

// 接收報價更新
socket.on('quote', (data) => {
  console.log('報價更新:', data)
})
```
