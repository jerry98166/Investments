#!/bin/bash

echo "=========================================="
echo "🚀 投資交易平台 - 快速啟動指南"
echo "=========================================="
echo ""

# 檢查 Python
if ! command -v python3 &> /dev/null; then
    echo "❌ 錯誤: 未安裝 Python3"
    echo "請先安裝 Python 3.8 或更高版本"
    exit 1
fi

echo "✅ Python 已安裝: $(python3 --version)"
echo ""

# 1. 安裝後端依賴
echo "📦 步驟 1/4: 安裝後端依賴..."
cd backend
if [ ! -d "venv" ]; then
    echo "創建虛擬環境..."
    python3 -m venv venv
fi

echo "啟動虛擬環境..."
source venv/bin/activate

echo "安裝依賴套件..."
pip install -r requirements.txt

# 2. 初始化資料庫
echo ""
echo "🗄️  步驟 2/4: 初始化資料庫..."
python init_db.py

# 3. 啟動後端
echo ""
echo "🚀 步驟 3/4: 啟動後端伺服器..."
echo "後端將在 http://localhost:8000 運行"
echo ""

# 在背景執行後端
uvicorn main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

echo "✅ 後端已啟動 (PID: $BACKEND_PID)"

# 回到根目錄
cd ..

# 4. 啟動前端
echo ""
echo "🎨 步驟 4/4: 啟動前端..."
cd frontend

# 檢查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 錯誤: 未安裝 Node.js"
    echo "請先安裝 Node.js 16 或更高版本"
    kill $BACKEND_PID
    exit 1
fi

echo "✅ Node.js 已安裝: $(node --version)"

# 安裝前端依賴
if [ ! -d "node_modules" ]; then
    echo "安裝前端依賴..."
    npm install
fi

echo ""
echo "=========================================="
echo "✅ 啟動完成！"
echo "=========================================="
echo ""
echo "📱 前端: http://localhost:5173"
echo "🔧 後端 API: http://localhost:8000"
echo "📖 API 文檔: http://localhost:8000/docs"
echo ""
echo "🔑 測試帳號:"
echo "   用戶名: demo"
echo "   密碼: 123456"
echo ""
echo "按 Ctrl+C 停止服務"
echo "=========================================="
echo ""

# 啟動前端（會阻塞在這裡）
npm run dev

# 當前端停止時，也停止後端
kill $BACKEND_PID
