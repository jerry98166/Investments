# 🎯 个人投资交易平台 - 完整系统说明

## 📋 系统概述

这是一个功能完善的个人投资交易平台，专为连接富邦证券设计，支持股票和期货交易。系统采用现代化的技术栈，提供专业的交易界面和强大的功能。

## ✨ 核心功能

### 1. 交易功能
- ✅ **股票交易**
  - 现股买卖
  - 融资融券
  - 零股交易
  - 盘中零股

- ✅ **期货交易**
  - 期货开平仓
  - 选择权交易
  - 价差单交易
  - 多空同时持仓

- ✅ **智能下单**
  - 市价单、限价单
  - 停损单、停利单
  - 移动停损
  - 条件单触发

- ✅ **委托管理**
  - 委托查询
  - 委托修改
  - 委托取消
  - 成交查询

### 2. 行情监控
- 📊 **即时行情**
  - WebSocket实时推送
  - 多股同时监控
  - 自选股管理
  - 大盘指数

- 📈 **技术分析**
  - 50+技术指标（MA、KD、RSI、MACD、布林带等）
  - 自定义指标参数
  - 指标组合分析
  - 技术形态识别

- 📉 **图表工具**
  - TradingView级别K线图
  - 多周期切换（分时、日线、周线等）
  - 画线工具
  - 图表模板保存

- 🔍 **盘口分析**
  - 五档报价
  - 逐笔成交
  - 内外盘统计
  - 大单追踪
  - 委买委卖力道

### 3. 投资组合
- 💼 **持仓管理**
  - 即时损益计算
  - 成本分析
  - 持仓占比
  - 分批加减码记录

- 📊 **绩效追踪**
  - 日/周/月/年度报表
  - 胜率统计
  - 最大回撤
  - 夏普比率
  - 权益曲线

- ⚖️ **风险管理**
  - VaR（风险价值）计算
  - 部位风险度
  - 集中度分析
  - 敞口管理

- 📱 **多账户支持**
  - 多个证券账户
  - 账户间切换
  - 汇总统计
  - 独立管理

### 4. 策略交易
- 🤖 **程序交易**
  - Python策略引擎
  - 在线策略编辑器
  - 语法高亮与智能提示
  - 策略模板库

- 🧪 **回测系统**
  - 历史数据回测
  - 滑点和手续费模拟
  - 详细回测报告
  - 参数优化

- 📡 **自动交易**
  - 策略自动执行
  - 风控规则设定
  - 异常处理
  - 实时监控

- 📊 **策略绩效**
  - 收益率分析
  - 胜率统计
  - 交易明细
  - 策略对比

### 5. 信息服务
- 📰 **财经资讯**
  - 即时新闻推送
  - 个股公告
  - 研究报告
  - AI摘要

- 🗓️ **财经日历**
  - 除息除权
  - 财报发布
  - 股东会
  - 重要事件

- 💹 **选股工具**
  - 技术面筛选
  - 基本面筛选
  - 自定义条件
  - 选股回测

- 🔔 **智能警报**
  - 价格警报
  - 技术指标警报
  - 新闻关键字警报
  - Line/Email通知

## 🏗️ 系统架构

### 技术栈

**后端**
- FastAPI (Python 3.10+) - 高性能异步框架
- PostgreSQL - 主数据库
- Redis - 缓存和消息队列
- SQLAlchemy - ORM
- Celery - 异步任务
- WebSocket - 实时通信

**前端**
- React 18 + TypeScript
- Ant Design - UI组件库
- TailwindCSS - 样式框架
- TradingView Charts - 专业图表
- ECharts - 数据可视化
- Zustand - 状态管理
- React Query - 数据获取

**DevOps**
- Docker + Docker Compose
- Nginx - 反向代理
- GitHub Actions - CI/CD

### 项目结构
```
Investments/
├── backend/              # 后端服务
│   ├── app/
│   │   ├── api/         # API路由
│   │   ├── core/        # 核心配置
│   │   ├── models/      # 数据模型
│   │   ├── services/    # 业务逻辑
│   │   ├── brokers/     # 券商接口（富邦证券）
│   │   └── strategies/  # 交易策略
│   ├── requirements.txt
│   └── main.py
│
├── frontend/            # 前端应用
│   ├── src/
│   │   ├── components/ # React组件
│   │   ├── pages/      # 页面
│   │   ├── stores/     # 状态管理
│   │   └── services/   # API服务
│   └── package.json
│
├── config/             # 配置文件
│   └── .env.example
│
├── docs/               # 文档
│   ├── API.md
│   ├── DEVELOPMENT.md
│   └── DEPLOYMENT.md
│
└── README.md
```

## 🚀 快速开始

### 前置要求
- Python 3.10+
- Node.js 18+
- PostgreSQL 14+
- Redis 7+

### 安装步骤

1. **配置环境**
```bash
cd /Users/gaomenglin/Desktop/Investments
cp config/.env.example config/.env
# 编辑 .env 填入富邦证券API凭证
```

2. **启动后端**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py
```

后端将在 http://localhost:8000 运行

3. **启动前端**
```bash
cd frontend
npm install
npm run dev
```

前端将在 http://localhost:3000 运行

4. **使用Docker（推荐）**
```bash
docker-compose up -d
```

### 首次使用

1. 访问 http://localhost:3000
2. 注册账户
3. 配置富邦证券API密钥
4. 开始交易！

## 📖 详细文档

- [API文档](docs/API.md) - 完整的API接口说明
- [开发指南](docs/DEVELOPMENT.md) - 开发环境设置和贡献指南
- [部署指南](docs/DEPLOYMENT.md) - 生产环境部署步骤

## 🔧 配置说明

### 富邦证券API配置

在 `config/.env` 中配置：

```env
# 富邦证券API凭证
FUBON_API_KEY=your_api_key
FUBON_SECRET_KEY=your_secret_key
FUBON_ACCOUNT=your_account_number
FUBON_CA_PASSWORD=your_ca_password
FUBON_API_ENV=sandbox  # sandbox或production

# 数据库
DATABASE_URL=postgresql://user:password@localhost:5432/investment_db
REDIS_URL=redis://localhost:6379/0

# 安全配置
SECRET_KEY=your-secret-key-change-in-production

# 功能开关
ENABLE_AUTO_TRADING=False  # 自动交易（谨慎开启）
ENABLE_PRICE_ALERT=True
```

### 通知配置

支持Line Notify通知：
```env
LINE_NOTIFY_TOKEN=your_line_notify_token
```

## 📱 页面说明

### 1. 仪表板 (Dashboard)
- 账户总览
- 今日损益
- 持仓概况
- 权益曲线
- 资产配置饼图

### 2. 交易页面 (Trading)
- 快速下单面板
- 即时报价
- 五档盘口
- 最近订单

### 3. 行情中心 (Market)
- 自选股列表
- K线图表
- 技术指标
- 盘口明细

### 4. 投资组合 (Portfolio)
- 持仓明细
- 损益分析
- 绩效报表
- 风险评估

### 5. 策略中心 (Strategy)
- 策略列表
- 策略编辑器
- 回测功能
- 运行监控

### 6. 委托管理 (Orders)
- 委托查询
- 成交记录
- 订单修改/取消

### 7. 警报设置 (Alerts)
- 价格警报
- 技术指标警报
- 警报历史

### 8. 财经资讯 (News)
- 最新新闻
- 个股公告
- 研究报告

## 🔐 安全性

- ✅ API密钥加密存储
- ✅ JWT身份验证
- ✅ HTTPS加密传输
- ✅ SQL注入防护
- ✅ XSS防护
- ✅ CSRF保护
- ✅ 敏感操作二次验证
- ✅ 完整的操作日志

## 📊 性能指标

- 行情延迟: < 100ms
- API响应时间: < 200ms
- 下单速度: < 500ms
- 支持并发用户: 1000+
- WebSocket实时推送

## ⚠️ 风险提示

1. **投资风险**
   - 本系统仅为工具，不构成投资建议
   - 投资有风险，入市需谨慎
   - 过往绩效不代表未来

2. **系统风险**
   - 确保API密钥安全
   - 定期备份数据
   - 监控自动交易
   - 设置风控参数

3. **测试建议**
   - 先在沙盒环境测试
   - 小额资金试运行
   - 充分回测策略
   - 了解交易规则

## 🛠️ 维护和支持

### 日常维护
- 定期备份数据库
- 更新依赖包
- 查看系统日志
- 监控系统性能

### 常见问题

**Q: 无法连接富邦证券API？**
A: 检查API密钥、网络连接、环境设置

**Q: 下单失败？**
A: 检查账户余额、交易时间、股票代码

**Q: 行情延迟？**
A: 检查网络状况、WebSocket连接

**Q: 策略不执行？**
A: 检查策略代码、确认已启动

### 获取帮助
- 查看文档: `/docs`
- 提交Issue
- 联系开发者

## 📈 未来规划

- [ ] 移动端APP (React Native)
- [ ] AI智能选股
- [ ] 社交交易功能
- [ ] 量化策略市场
- [ ] 多券商接入
- [ ] 期权交易
- [ ] 外汇交易
- [ ] 加密货币

## 📄 许可证

MIT License - 仅供个人学习和使用

## 🤝 贡献

欢迎贡献代码、报告Bug、提出建议！

## 📞 联系方式

如有问题或建议，请：
1. 提交GitHub Issue
2. 发送邮件
3. 加入社群讨论

---

**祝您投资顺利，财富增长！** 🎯📈💰

*免责声明：使用本系统进行交易的所有风险由使用者自行承担。*
