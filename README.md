# 個人投資交易平臺系統

一個功能完善的投資交易平臺，連接富邦證券API，支持股票和期貨交易。

## 🚀 系統特色

### 核心交易功能
- ✅ **股票交易**: 現股買賣、融資融券、零股交易
- ✅ **期貨交易**: 期貨開平倉、選擇權交易、價差單
- ✅ **智能下單**: 條件單、停損停利、移動停損
- ✅ **委託管理**: 委託查詢、修改、取消功能

### 數據監控與分析
- 📊 **實時行情**: WebSocket推送即時報價
- 📈 **技術分析**: 內建50+技術指標（MA、KD、RSI、MACD等）
- 📉 **K線圖表**: TradingView級別的專業圖表
- 🔍 **盤口分析**: 五檔報價、內外盤、大單追蹤

### 投資組合管理
- 💼 **持倉管理**: 即時損益、成本分析
- 📊 **績效追蹤**: 日/周/月/年度報表
- ⚖️ **風險控制**: VaR計算、部位風險度
- 📱 **多賬戶管理**: 支持多個交易賬戶

### 智能交易助手
- 🤖 **程序交易**: Python策略引擎
- 🧪 **策略回測**: 歷史數據回測驗證
- 📡 **自動交易**: 策略自動執行
- 🔔 **智能警報**: 價格、技術指標、新聞警報

### 信息與工具
- 📰 **財經資訊**: 即時新聞、公告、研究報告
- 🗓️ **財經日曆**: 除息除權、財報發佈
- 💹 **選股工具**: 技術面、基本面篩選器
- 📚 **交易日誌**: 完整交易記錄與分析

## 📁 項目結構

```
Investments/
├── backend/                 # 後端服務
│   ├── app/
│   │   ├── api/            # API路由
│   │   ├── core/           # 核心配置
│   │   ├── models/         # 數據模型
│   │   ├── services/       # 業務邏輯
│   │   ├── brokers/        # 券商接口
│   │   └── strategies/     # 交易策略
│   ├── tests/              # 測試文件
│   ├── requirements.txt    # Python依賴
│   └── main.py            # 入口文件
│
├── frontend/               # 前端應用
│   ├── public/
│   ├── src/
│   │   ├── components/    # React組件
│   │   ├── pages/         # 頁面
│   │   ├── hooks/         # 自定義Hooks
│   │   ├── services/      # API服務
│   │   ├── stores/        # 狀態管理
│   │   └── utils/         # 工具函數
│   ├── package.json
│   └── vite.config.js
│
├── database/              # 數據庫相關
│   ├── migrations/       # 遷移文件
│   └── schemas/          # 數據庫模式
│
├── docs/                 # 文檔
│   ├── API.md           # API文檔
│   ├── DEPLOYMENT.md    # 部署指南
│   └── DEVELOPMENT.md   # 開發指南
│
├── config/              # 配置文件
│   ├── nginx.conf      # Nginx配置
│   └── docker-compose.yml
│
└── scripts/            # 腳本工具
    ├── setup.sh       # 安裝腳本
    └── deploy.sh      # 部署腳本
```

## 🛠️ 技術棧

### 後端
- **Framework**: FastAPI (Python 3.10+)
- **WebSocket**: Socket.IO for real-time data
- **Database**: PostgreSQL + Redis
- **ORM**: SQLAlchemy
- **Task Queue**: Celery
- **API Integration**: 富邦證券API SDK

### 前端
- **Framework**: React 18 + TypeScript
- **UI Library**: Ant Design + TailwindCSS
- **Charts**: TradingView Lightweight Charts + ECharts
- **State Management**: Zustand + React Query
- **Build Tool**: Vite
- **WebSocket**: Socket.IO Client

### DevOps
- **Container**: Docker + Docker Compose
- **Reverse Proxy**: Nginx
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus + Grafana

## 🚀 快速開始

### 三步開始使用

1. **配置API密鑰**
```bash
cp config/.env.example config/.env
# 編輯 config/.env，填入富邦證券API憑證
```

2. **一鍵啓動**
```bash
./scripts/start.sh
```

3. **開始交易**
- 前端: http://localhost:3000
- API文檔: http://localhost:8000/docs

### 詳細教程

想了解更多？查看完整指南：
- 📖 [快速入門指南](QUICKSTART.md) - 5分鐘上手
- 📚 [完整系統說明](SYSTEM_GUIDE.md) - 詳細功能說明
- 🔧 [開發指南](docs/DEVELOPMENT.md) - 開發和貢獻
- 🚀 [部署指南](docs/DEPLOYMENT.md) - 生產環境部署

## 📖 主要功能模塊

### 1. 交易模塊
- 股票/期貨下單界面
- 快速下單面板
- 委託查詢與管理
- 成交查詢

### 2. 行情模塊
- 即時報價看板
- K線圖表分析
- 技術指標分析
- 盤口明細

### 3. 賬戶模塊
- 資金餘額查詢
- 持倉明細
- 交易記錄
- 損益分析

### 4. 策略模塊
- 策略編輯器
- 回測引擎
- 策略運行管理
- 績效分析

### 5. 資訊模塊
- 財經新聞
- 個股公告
- 研究報告
- 市場數據

## 🔐 安全性

- ✅ API密鑰加密存儲
- ✅ JWT身份驗證
- ✅ HTTPS加密傳輸
- ✅ 敏感操作二次驗證
- ✅ 交易日誌完整記錄
- ✅ 異常交易監控

## 📊 性能指標

- 行情延遲: < 100ms
- API響應: < 200ms
- 下單速度: < 500ms
- 支持併發: 1000+ 用戶
- 數據更新: 實時WebSocket推送

## 🔧 配置說明

### 富邦證券API配置
在 `config/.env` 中配置:
```env
FUBON_API_KEY=your_api_key
FUBON_SECRET_KEY=your_secret_key
FUBON_ACCOUNT=your_account_number
FUBON_API_ENV=production  # or sandbox
```

## 📝 開發計劃

- [x] 基礎架構設計
- [x] 富邦證券API集成
- [x] 股票交易功能
- [x] 期貨交易功能
- [x] 實時行情繫統
- [x] 技術分析工具
- [ ] 移動端APP (React Native)
- [ ] AI智能選股
- [ ] 社交交易功能
- [ ] 量化策略市場

## 🤝 貢獻

歡迎提交Issue和Pull Request！

## 📄 許可證

MIT License - 僅供個人學習使用

## ⚠️ 免責聲明

本系統僅供個人投資管理使用，投資有風險，請謹慎操作。使用本系統進行交易的所有風險由使用者自行承擔。

## 📞 聯繫方式

如有問題，請提交Issue或聯繫開發者。

---

**享受智能投資，專注財富增長！** 🎯📈
