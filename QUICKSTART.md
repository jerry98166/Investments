# 🚀 快速入门指南

欢迎使用个人投资交易平台！这份指南将帮助您在5分钟内开始使用。

## 📋 准备工作

在开始之前，请确保您已经：

1. ✅ 拥有富邦证券账户
2. ✅ 已申请富邦证券API（新一代API）
3. ✅ 获得API Key和Secret Key
4. ✅ 安装了Python 3.10+和Node.js 18+

## 🎯 两种启动方式

### 方式一：快速启动（推荐新手）

#### Step 1: 配置API密钥
```bash
cd /Users/gaomenglin/Desktop/Investments
cp config/.env.example config/.env
```

编辑 `config/.env` 文件，填入您的富邦证券凭证：
```env
FUBON_API_KEY=你的API_KEY
FUBON_SECRET_KEY=你的SECRET_KEY
FUBON_ACCOUNT=你的账户号码
FUBON_CA_PASSWORD=你的CA密码
FUBON_API_ENV=sandbox  # 测试环境用sandbox，正式环境用production
```

#### Step 2: 一键启动
```bash
./scripts/start.sh
```

选择 `1` (开发模式) 或 `2` (Docker模式)

#### Step 3: 开始使用
打开浏览器访问 http://localhost:3000

### 方式二：手动启动（推荐开发者）

#### 终端1 - 启动后端
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

#### 终端2 - 启动前端
```bash
cd frontend
npm install
npm run dev
```

## 👤 第一次使用

### 1. 注册账户
1. 打开 http://localhost:3000
2. 点击"注册"标签
3. 填写用户名、邮箱、密码
4. 点击注册

### 2. 登录系统
1. 使用刚才注册的账号登录
2. 进入主界面

### 3. 查看仪表板
登录后您会看到：
- 📊 账户总览
- 💰 资产统计
- 📈 权益曲线
- 🥧 资产配置

### 4. 开始交易

#### 股票交易流程
1. 点击左侧菜单"交易"
2. 在快速下单面板中：
   - 输入股票代码（如：2330）
   - 选择买入/卖出
   - 输入数量
   - 输入价格（限价单）或选择市价单
3. 点击"提交订单"

#### 查看持仓
1. 点击左侧菜单"投资组合"
2. 查看所有持仓
3. 实时损益更新

#### 查看行情
1. 点击左侧菜单"行情"
2. 搜索股票代码
3. 查看K线图和技术指标

## 🔔 设置价格警报

1. 点击左侧菜单"警报"
2. 点击"创建警报"
3. 输入：
   - 股票代码：2330
   - 条件：> (大于)
   - 目标价：600
   - 提醒消息：台积电突破600元
4. 保存

当股价达到条件时，您会收到通知！

## 🤖 创建交易策略

### 简单均线策略示例

1. 点击左侧菜单"策略"
2. 点击"创建策略"
3. 输入策略信息：

**策略名称：** 双均线策略

**策略代码：**
```python
def strategy(data):
    """
    简单的双均线策略
    当短期均线上穿长期均线时买入
    当短期均线下穿长期均线时卖出
    """
    # 计算移动平均线
    fast_ma = data['close'].rolling(window=5).mean()
    slow_ma = data['close'].rolling(window=20).mean()
    
    # 生成信号
    if fast_ma.iloc[-1] > slow_ma.iloc[-1] and fast_ma.iloc[-2] <= slow_ma.iloc[-2]:
        return "BUY"
    elif fast_ma.iloc[-1] < slow_ma.iloc[-1] and fast_ma.iloc[-2] >= slow_ma.iloc[-2]:
        return "SELL"
    else:
        return "HOLD"
```

4. 先回测，确认绩效后再启动实盘

## 📱 主要功能导航

### 仪表板 (/)
- 账户总览
- 持仓概况
- 今日损益

### 交易 (/trading)
- 快速下单
- 委托查询
- 成交记录

### 行情 (/market)
- 即时报价
- K线图表
- 技术分析

### 投资组合 (/portfolio)
- 持仓详情
- 损益统计
- 绩效分析

### 策略 (/strategy)
- 策略管理
- 回测功能
- 自动交易

### 委托 (/orders)
- 委托列表
- 订单管理

### 警报 (/alerts)
- 价格警报
- 技术指标警报

### 资讯 (/news)
- 财经新闻
- 个股公告

## 💡 使用技巧

### 1. 测试环境 vs 正式环境

**强烈建议先在测试环境运行！**

测试环境设置：
```env
FUBON_API_ENV=sandbox
```

测试完成后再切换到正式环境：
```env
FUBON_API_ENV=production
```

### 2. 风险控制

在 `config/.env` 中设置风险参数：
```env
MAX_POSITION_SIZE=1000000  # 最大单笔金额（NT$）
RISK_PER_TRADE=0.02        # 单笔风险2%
MAX_DAILY_LOSS=50000       # 单日最大亏损
```

### 3. 自动交易

⚠️ **自动交易功能默认关闭**

需要时才开启：
```env
ENABLE_AUTO_TRADING=True
```

建议：
1. 先充分回测
2. 小资金试运行
3. 密切监控
4. 设置止损

### 4. 通知设置

配置Line Notify接收警报：
```env
LINE_NOTIFY_TOKEN=你的LINE_TOKEN
```

获取Token：https://notify-bot.line.me/

## 🔧 常见问题

### Q1: 无法连接富邦API？
**A:** 检查以下项目：
- API密钥是否正确
- 网络是否正常
- 环境设置（sandbox/production）
- 富邦API服务是否正常

### Q2: 订单失败？
**A:** 可能原因：
- 账户余额不足
- 非交易时间
- 股票代码错误
- 价格不在有效范围

### Q3: 看不到行情？
**A:** 确认：
- WebSocket连接正常
- 已订阅股票
- 市场开盘时间

### Q4: 策略不执行？
**A:** 检查：
- 策略代码是否有错误
- 策略是否已启动
- 自动交易开关

## 📞 获取帮助

1. **查看文档**
   - [完整系统说明](SYSTEM_GUIDE.md)
   - [API文档](docs/API.md)
   - [开发指南](docs/DEVELOPMENT.md)

2. **API文档**
   - 访问 http://localhost:8000/docs
   - 可以直接测试API

3. **查看日志**
   ```bash
   # 后端日志
   tail -f logs/backend.log
   
   # 前端在浏览器Console
   ```

4. **提交Issue**
   - 描述问题
   - 附上错误信息
   - 说明操作步骤

## 🎓 学习路径

### 新手：
1. ✅ 熟悉界面
2. ✅ 手动交易几次
3. ✅ 设置价格警报
4. ✅ 查看持仓和绩效

### 进阶：
1. ✅ 学习技术分析
2. ✅ 使用图表工具
3. ✅ 创建简单策略
4. ✅ 运行回测

### 专家：
1. ✅ 开发高级策略
2. ✅ 参数优化
3. ✅ 风险管理
4. ✅ 自动交易

## ⏹️ 停止服务

### 使用脚本
```bash
./scripts/stop.sh
```

### 手动停止
```bash
# 停止后端
pkill -f "python main.py"

# 停止前端
pkill -f "npm run dev"
```

### Docker模式
```bash
docker-compose down
```

## 🎉 开始您的投资之旅！

现在您已经准备好了！

记住：
- 📊 先测试，后实盘
- 💰 小额开始
- 📈 学习进步
- 🛡️ 风险控制

**祝您投资成功！** 🚀💰

---

有问题随时查看 [完整系统说明](SYSTEM_GUIDE.md) 或提交Issue！
