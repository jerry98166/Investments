# 个人投资交易平台系统

一个功能完善的投资交易平台，连接富邦证券API，支持股票和期货交易。

## 🚀 系统特色

### 核心交易功能
- ✅ **股票交易**: 现股买卖、融资融券、零股交易
- ✅ **期货交易**: 期货开平仓、选择权交易、价差单
- ✅ **智能下单**: 条件单、停损停利、移动停损
- ✅ **委托管理**: 委托查询、修改、取消功能

### 数据监控与分析
- 📊 **实时行情**: WebSocket推送即时报价
- 📈 **技术分析**: 内建50+技术指标（MA、KD、RSI、MACD等）
- 📉 **K线图表**: TradingView级别的专业图表
- 🔍 **盘口分析**: 五档报价、内外盘、大单追踪

### 投资组合管理
- 💼 **持仓管理**: 即时损益、成本分析
- 📊 **绩效追踪**: 日/周/月/年度报表
- ⚖️ **风险控制**: VaR计算、部位风险度
- 📱 **多账户管理**: 支持多个交易账户

### 智能交易助手
- 🤖 **程序交易**: Python策略引擎
- 🧪 **策略回测**: 历史数据回测验证
- 📡 **自动交易**: 策略自动执行
- 🔔 **智能警报**: 价格、技术指标、新闻警报

### 信息与工具
- 📰 **财经资讯**: 即时新闻、公告、研究报告
- 🗓️ **财经日历**: 除息除权、财报发布
- 💹 **选股工具**: 技术面、基本面筛选器
- 📚 **交易日志**: 完整交易记录与分析

## 📁 项目结构

```
Investments/
├── backend/                 # 后端服务
│   ├── app/
│   │   ├── api/            # API路由
│   │   ├── core/           # 核心配置
│   │   ├── models/         # 数据模型
│   │   ├── services/       # 业务逻辑
│   │   ├── brokers/        # 券商接口
│   │   └── strategies/     # 交易策略
│   ├── tests/              # 测试文件
│   ├── requirements.txt    # Python依赖
│   └── main.py            # 入口文件
│
├── frontend/               # 前端应用
│   ├── public/
│   ├── src/
│   │   ├── components/    # React组件
│   │   ├── pages/         # 页面
│   │   ├── hooks/         # 自定义Hooks
│   │   ├── services/      # API服务
│   │   ├── stores/        # 状态管理
│   │   └── utils/         # 工具函数
│   ├── package.json
│   └── vite.config.js
│
├── database/              # 数据库相关
│   ├── migrations/       # 迁移文件
│   └── schemas/          # 数据库模式
│
├── docs/                 # 文档
│   ├── API.md           # API文档
│   ├── DEPLOYMENT.md    # 部署指南
│   └── DEVELOPMENT.md   # 开发指南
│
├── config/              # 配置文件
│   ├── nginx.conf      # Nginx配置
│   └── docker-compose.yml
│
└── scripts/            # 脚本工具
    ├── setup.sh       # 安装脚本
    └── deploy.sh      # 部署脚本
```

## 🛠️ 技术栈

### 后端
- **Framework**: FastAPI (Python 3.10+)
- **WebSocket**: Socket.IO for real-time data
- **Database**: PostgreSQL + Redis
- **ORM**: SQLAlchemy
- **Task Queue**: Celery
- **API Integration**: 富邦证券API SDK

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

## 🚀 快速开始

### 三步开始使用

1. **配置API密钥**
```bash
cp config/.env.example config/.env
# 编辑 config/.env，填入富邦证券API凭证
```

2. **一键启动**
```bash
./scripts/start.sh
```

3. **开始交易**
- 前端: http://localhost:3000
- API文档: http://localhost:8000/docs

### 详细教程

想了解更多？查看完整指南：
- 📖 [快速入门指南](QUICKSTART.md) - 5分钟上手
- 📚 [完整系统说明](SYSTEM_GUIDE.md) - 详细功能说明
- 🔧 [开发指南](docs/DEVELOPMENT.md) - 开发和贡献
- 🚀 [部署指南](docs/DEPLOYMENT.md) - 生产环境部署

## 📖 主要功能模块

### 1. 交易模块
- 股票/期货下单界面
- 快速下单面板
- 委托查询与管理
- 成交查询

### 2. 行情模块
- 即时报价看板
- K线图表分析
- 技术指标分析
- 盘口明细

### 3. 账户模块
- 资金余额查询
- 持仓明细
- 交易记录
- 损益分析

### 4. 策略模块
- 策略编辑器
- 回测引擎
- 策略运行管理
- 绩效分析

### 5. 资讯模块
- 财经新闻
- 个股公告
- 研究报告
- 市场数据

## 🔐 安全性

- ✅ API密钥加密存储
- ✅ JWT身份验证
- ✅ HTTPS加密传输
- ✅ 敏感操作二次验证
- ✅ 交易日志完整记录
- ✅ 异常交易监控

## 📊 性能指标

- 行情延迟: < 100ms
- API响应: < 200ms
- 下单速度: < 500ms
- 支持并发: 1000+ 用户
- 数据更新: 实时WebSocket推送

## 🔧 配置说明

### 富邦证券API配置
在 `config/.env` 中配置:
```env
FUBON_API_KEY=your_api_key
FUBON_SECRET_KEY=your_secret_key
FUBON_ACCOUNT=your_account_number
FUBON_API_ENV=production  # or sandbox
```

## 📝 开发计划

- [x] 基础架构设计
- [x] 富邦证券API集成
- [x] 股票交易功能
- [x] 期货交易功能
- [x] 实时行情系统
- [x] 技术分析工具
- [ ] 移动端APP (React Native)
- [ ] AI智能选股
- [ ] 社交交易功能
- [ ] 量化策略市场

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📄 许可证

MIT License - 仅供个人学习使用

## ⚠️ 免责声明

本系统仅供个人投资管理使用，投资有风险，请谨慎操作。使用本系统进行交易的所有风险由使用者自行承担。

## 📞 联系方式

如有问题，请提交Issue或联系开发者。

---

**享受智能投资，专注财富增长！** 🎯📈
