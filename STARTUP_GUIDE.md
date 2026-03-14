# 🚀 投資交易平臺 - 快速啟動指南

## 📋 系統需求

- **Python 3.8+** 
- **Node.js 16+**
- **npm 或 yarn**

## 🎯 方式一：一鍵啟動（推薦）

### macOS / Linux

```bash
# 給予執行權限
chmod +x start.sh

# 執行啟動腳本
./start.sh
```

### Windows

```bash
# 使用 Git Bash 或 WSL
bash start.sh
```

## 🛠️ 方式二：手動啟動

### 步驟 1: 初始化後端

```bash
# 進入後端目錄
cd backend

# 創建虛擬環境（首次需要）
python3 -m venv venv

# 啟動虛擬環境
# macOS/Linux:
source venv/bin/activate
# Windows:
# venv\Scripts\activate

# 安裝依賴
pip install -r requirements.txt

# 初始化資料庫（創建表和示範用戶）
python init_db.py

# 啟動後端伺服器
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 步驟 2: 啟動前端

開啟新終端視窗：

```bash
# 進入前端目錄
cd frontend

# 安裝依賴（首次需要）
npm install

# 啟動開發伺服器
npm run dev
```

## 🌐 訪問應用

- **前端介面**: http://localhost:5173
- **後端 API**: http://localhost:8000
- **API 文檔**: http://localhost:8000/docs
- **資料庫文件**: `backend/investment.db` (SQLite)

## 🔑 測試帳號

初始化資料庫後會自動創建示範帳號：

```
用戶名: demo
密碼: 123456
```

## 📚 資料庫說明

### 當前配置（SQLite - 開發用）

- **位置**: `backend/investment.db`
- **優點**: 無需安裝額外軟體，開箱即用
- **適用**: 本地開發和測試

### 切換到 PostgreSQL（生產環境推薦）

1. 安裝 PostgreSQL
2. 創建資料庫：
   ```sql
   CREATE DATABASE investment_db;
   CREATE USER investment_user WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE investment_db TO investment_user;
   ```

3. 修改 `.env` 文件：
   ```env
   DATABASE_URL=postgresql://investment_user:your_password@localhost:5432/investment_db
   ```

4. 重新初始化資料庫：
   ```bash
   cd backend
   python init_db.py
   ```

### 使用 Docker（可選）

```bash
# 啟動 PostgreSQL 和 Redis
docker-compose up -d postgres redis

# 更新 .env 使用 Docker 資料庫
DATABASE_URL=postgresql://investment_user:investment_pass@localhost:5432/investment_db
```

## 🔧 環境變數配置

複製 `.env.example` 到 `.env` 並根據需要修改：

```bash
cp .env.example .env
```

主要配置項：

```env
# 資料庫（預設使用 SQLite）
DATABASE_URL=sqlite+aiosqlite:///./investment.db

# 安全密鑰（生產環境請務必修改）
SECRET_KEY=your-super-secret-key

# 富邦證券 API（如需使用實際交易）
FUBON_API_KEY=your_api_key
FUBON_SECRET_KEY=your_secret_key
FUBON_ACCOUNT=your_account
```

## 🐛 常見問題

### 1. 註冊失敗

**原因**: 資料庫未初始化

**解決**:
```bash
cd backend
python init_db.py
```

### 2. 模組找不到

**原因**: 依賴未安裝或虛擬環境未啟動

**解決**:
```bash
cd backend
source venv/bin/activate  # 啟動虛擬環境
pip install -r requirements.txt
```

### 3. 前端無法連接後端

**原因**: CORS 配置或後端未啟動

**解決**:
- 確認後端正在運行 (http://localhost:8000)
- 檢查 `backend/main.py` 的 CORS 配置
- 確認前端 API 配置 (`frontend/src/services/api.ts`)

### 4. SQLite 鎖定錯誤

**原因**: 多個進程同時訪問 SQLite

**解決**:
- 使用 PostgreSQL（推薦生產環境）
- 或重啟後端服務

## 📖 進階配置

### 啟用 WebSocket（即時行情）

```bash
# 啟動 WebSocket 服務
cd backend
python -m app.websocket
```

### 配置 Line 通知

在 `.env` 添加：
```env
LINE_NOTIFY_TOKEN=your_line_notify_token
```

### 啟用郵件通知

在 `.env` 添加：
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
```

## 📱 生產部署

參考文檔：
- [Docker 部署指南](docs/DEPLOYMENT.md)
- [API 文檔](docs/API.md)
- [開發指南](docs/DEVELOPMENT.md)

## 🆘 獲取幫助

如遇問題：
1. 查看終端錯誤訊息
2. 檢查 `backend/logs/` 日誌文件
3. 查閱 API 文檔: http://localhost:8000/docs

---

**祝您使用愉快！** 🎉
