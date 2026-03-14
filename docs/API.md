# API文档

## 基础信息

- 基础URL: `http://localhost:8000/api`
- 认证方式: Bearer Token (JWT)
- 内容类型: `application/json`

## 认证相关

### 注册
```http
POST /auth/register
Content-Type: application/json

{
  "username": "user123",
  "email": "user@example.com",
  "password": "password123",
  "full_name": "张三"
}
```

### 登录
```http
POST /auth/login
Content-Type: application/x-www-form-urlencoded

username=user123&password=password123
```

响应：
```json
{
  "access_token": "eyJhbGc...",
  "token_type": "bearer"
}
```

### 获取用户信息
```http
GET /auth/me
Authorization: Bearer {token}
```

## 交易相关

### 下单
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

### 查询订单
```http
GET /trading/orders?status=pending&symbol=2330
Authorization: Bearer {token}
```

### 取消订单
```http
POST /trading/orders/{order_id}/cancel
Authorization: Bearer {token}
```

### 查询持仓
```http
GET /trading/positions
Authorization: Bearer {token}
```

### 查询账户信息
```http
GET /trading/account
Authorization: Bearer {token}
```

## 行情相关

### 获取即时报价
```http
GET /market/quote/{symbol}
Authorization: Bearer {token}
```

### 获取多个报价
```http
GET /market/quotes?symbols=2330,2317,2454
Authorization: Bearer {token}
```

### 获取K线数据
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

### 获取五档报价
```http
GET /market/depth/{symbol}
Authorization: Bearer {token}
```

## 投资组合相关

### 获取持仓列表
```http
GET /portfolio/positions
Authorization: Bearer {token}
```

### 获取投资组合摘要
```http
GET /portfolio/summary
Authorization: Bearer {token}
```

### 获取投资绩效
```http
GET /portfolio/performance?period=1m
Authorization: Bearer {token}
```

参数：
- period: 1d, 1w, 1m, 3m, 1y, all

### 获取资产配置
```http
GET /portfolio/allocation
Authorization: Bearer {token}
```

### 获取风险指标
```http
GET /portfolio/risk
Authorization: Bearer {token}
```

## 策略相关

### 创建策略
```http
POST /strategy/
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "均线策略",
  "description": "简单的均线交叉策略",
  "code": "def strategy():\n    pass",
  "parameters": {
    "fast_period": 5,
    "slow_period": 20
  }
}
```

### 获取策略列表
```http
GET /strategy/
Authorization: Bearer {token}
```

### 运行回测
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

### 启动策略
```http
POST /strategy/{strategy_id}/activate
Authorization: Bearer {token}
```

### 停止策略
```http
POST /strategy/{strategy_id}/deactivate
Authorization: Bearer {token}
```

## 警报相关

### 创建警报
```http
POST /alerts/
Authorization: Bearer {token}
Content-Type: application/json

{
  "symbol": "2330",
  "condition": ">",
  "target_price": 600.0,
  "message": "台积电突破600元"
}
```

### 获取警报列表
```http
GET /alerts/?is_active=true
Authorization: Bearer {token}
```

### 删除警报
```http
DELETE /alerts/{alert_id}
Authorization: Bearer {token}
```

## 新闻相关

### 获取新闻列表
```http
GET /news/?symbol=2330&limit=20
Authorization: Bearer {token}
```

### 搜索新闻
```http
GET /news/search/?keyword=台积电&limit=20
Authorization: Bearer {token}
```

## 错误码

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 401 | 未认证 |
| 403 | 无权限 |
| 404 | 资源不存在 |
| 500 | 服务器错误 |

## WebSocket连接

### 订阅即时行情
```javascript
import io from 'socket.io-client'

const socket = io('ws://localhost:8001')

// 订阅股票报价
socket.emit('subscribe', { symbols: ['2330', '2317'] })

// 接收报价更新
socket.on('quote', (data) => {
  console.log('报价更新:', data)
})
```
