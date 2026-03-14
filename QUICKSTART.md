# 🚀 快速入門指南

歡迎使用個人投資交易平臺！這份指南將幫助您在5分鐘內開始使用。

## 📋 準備工作

在開始之前，請確保您已經：

1. ✅ 擁有富邦證券賬戶
2. ✅ 已申請富邦證券API（新一代API）
3. ✅ 獲得API Key和Secret Key
4. ✅ 安裝了Python 3.10+和Node.js 18+

## 🎯 兩種啓動方式

### 方式一：快速啓動（推薦新手）

#### Step 1: 配置API密鑰
```bash
cd /Users/gaomenglin/Desktop/Investments
cp config/.env.example config/.env
```

編輯 `config/.env` 文件，填入您的富邦證券憑證：
```env
FUBON_API_KEY=你的API_KEY
FUBON_SECRET_KEY=你的SECRET_KEY
FUBON_ACCOUNT=你的賬戶號碼
FUBON_CA_PASSWORD=你的CA密碼
FUBON_API_ENV=sandbox  # 測試環境用sandbox，正式環境用production
```

#### Step 2: 一鍵啓動
```bash
./scripts/start.sh
```

選擇 `1` (開發模式) 或 `2` (Docker模式)

#### Step 3: 開始使用
打開瀏覽器訪問 http://localhost:3000

### 方式二：手動啓動（推薦開發者）

#### 終端1 - 啓動後端
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

#### 終端2 - 啓動前端
```bash
cd frontend
npm install
npm run dev
```

## 👤 第一次使用

### 1. 註冊賬戶
1. 打開 http://localhost:3000
2. 點擊"註冊"標籤
3. 填寫用戶名、郵箱、密碼
4. 點擊註冊

### 2. 登錄系統
1. 使用剛纔註冊的賬號登錄
2. 進入主界面

### 3. 查看儀錶板
登錄後您會看到：
- 📊 賬戶總覽
- 💰 資產統計
- 📈 權益曲線
- 🥧 資產配置

### 4. 開始交易

#### 股票交易流程
1. 點擊左側菜單"交易"
2. 在快速下單面板中：
   - 輸入股票代碼（如：2330）
   - 選擇買入/賣出
   - 輸入數量
   - 輸入價格（限價單）或選擇市價單
3. 點擊"提交訂單"

#### 查看持倉
1. 點擊左側菜單"投資組合"
2. 查看所有持倉
3. 實時損益更新

#### 查看行情
1. 點擊左側菜單"行情"
2. 搜索股票代碼
3. 查看K線圖和技術指標

## 🔔 設置價格警報

1. 點擊左側菜單"警報"
2. 點擊"創建警報"
3. 輸入：
   - 股票代碼：2330
   - 條件：> (大於)
   - 目標價：600
   - 提醒消息：臺積電突破600元
4. 保存

當股價達到條件時，您會收到通知！

## 🤖 創建交易策略

### 簡單均線策略示例

1. 點擊左側菜單"策略"
2. 點擊"創建策略"
3. 輸入策略信息：

**策略名稱：** 雙均線策略

**策略代碼：**
```python
def strategy(data):
    """
    簡單的雙均線策略
    當短期均線上穿長期均線時買入
    當短期均線下穿長期均線時賣出
    """
    # 計算移動平均線
    fast_ma = data['close'].rolling(window=5).mean()
    slow_ma = data['close'].rolling(window=20).mean()
    
    # 生成信號
    if fast_ma.iloc[-1] > slow_ma.iloc[-1] and fast_ma.iloc[-2] <= slow_ma.iloc[-2]:
        return "BUY"
    elif fast_ma.iloc[-1] < slow_ma.iloc[-1] and fast_ma.iloc[-2] >= slow_ma.iloc[-2]:
        return "SELL"
    else:
        return "HOLD"
```

4. 先回測，確認績效後再啓動實盤

## 📱 主要功能導航

### 儀錶板 (/)
- 賬戶總覽
- 持倉概況
- 今日損益

### 交易 (/trading)
- 快速下單
- 委託查詢
- 成交記錄

### 行情 (/market)
- 即時報價
- K線圖表
- 技術分析

### 投資組合 (/portfolio)
- 持倉詳情
- 損益統計
- 績效分析

### 策略 (/strategy)
- 策略管理
- 回測功能
- 自動交易

### 委託 (/orders)
- 委託列表
- 訂單管理

### 警報 (/alerts)
- 價格警報
- 技術指標警報

### 資訊 (/news)
- 財經新聞
- 個股公告

## 💡 使用技巧

### 1. 測試環境 vs 正式環境

**強烈建議先在測試環境運行！**

測試環境設置：
```env
FUBON_API_ENV=sandbox
```

測試完成後再切換到正式環境：
```env
FUBON_API_ENV=production
```

### 2. 風險控制

在 `config/.env` 中設置風險參數：
```env
MAX_POSITION_SIZE=1000000  # 最大單筆金額（NT$）
RISK_PER_TRADE=0.02        # 單筆風險2%
MAX_DAILY_LOSS=50000       # 單日最大虧損
```

### 3. 自動交易

⚠️ **自動交易功能默認關閉**

需要時纔開啓：
```env
ENABLE_AUTO_TRADING=True
```

建議：
1. 先充分回測
2. 小資金試運行
3. 密切監控
4. 設置止損

### 4. 通知設置

配置Line Notify接收警報：
```env
LINE_NOTIFY_TOKEN=你的LINE_TOKEN
```

獲取Token：https://notify-bot.line.me/

## 🔧 常見問題

### Q1: 無法連接富邦API？
**A:** 檢查以下項目：
- API密鑰是否正確
- 網絡是否正常
- 環境設置（sandbox/production）
- 富邦API服務是否正常

### Q2: 訂單失敗？
**A:** 可能原因：
- 賬戶餘額不足
- 非交易時間
- 股票代碼錯誤
- 價格不在有效範圍

### Q3: 看不到行情？
**A:** 確認：
- WebSocket連接正常
- 已訂閱股票
- 市場開盤時間

### Q4: 策略不執行？
**A:** 檢查：
- 策略代碼是否有錯誤
- 策略是否已啓動
- 自動交易開關

## 📞 獲取幫助

1. **查看文檔**
   - [完整系統說明](SYSTEM_GUIDE.md)
   - [API文檔](docs/API.md)
   - [開發指南](docs/DEVELOPMENT.md)

2. **API文檔**
   - 訪問 http://localhost:8000/docs
   - 可以直接測試API

3. **查看日誌**
   ```bash
   # 後端日誌
   tail -f logs/backend.log
   
   # 前端在瀏覽器Console
   ```

4. **提交Issue**
   - 描述問題
   - 附上錯誤信息
   - 說明操作步驟

## 🎓 學習路徑

### 新手：
1. ✅ 熟悉界面
2. ✅ 手動交易幾次
3. ✅ 設置價格警報
4. ✅ 查看持倉和績效

### 進階：
1. ✅ 學習技術分析
2. ✅ 使用圖表工具
3. ✅ 創建簡單策略
4. ✅ 運行回測

### 專家：
1. ✅ 開發高級策略
2. ✅ 參數優化
3. ✅ 風險管理
4. ✅ 自動交易

## ⏹️ 停止服務

### 使用腳本
```bash
./scripts/stop.sh
```

### 手動停止
```bash
# 停止後端
pkill -f "python main.py"

# 停止前端
pkill -f "npm run dev"
```

### Docker模式
```bash
docker-compose down
```

## 🎉 開始您的投資之旅！

現在您已經準備好了！

記住：
- 📊 先測試，後實盤
- 💰 小額開始
- 📈 學習進步
- 🛡️ 風險控制

**祝您投資成功！** 🚀💰

---

有問題隨時查看 [完整系統說明](SYSTEM_GUIDE.md) 或提交Issue！
