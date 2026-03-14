#!/bin/bash

echo "🚀 投資交易平臺安裝腳本"
echo "================================"

# 檢查Python版本
echo "檢查Python版本..."
python3 --version || { echo "❌ 請先安裝Python 3.10+"; exit 1; }

# 檢查Node.js版本
echo "檢查Node.js版本..."
node --version || { echo "❌ 請先安裝Node.js 18+"; exit 1; }

# 檢查PostgreSQL
echo "檢查PostgreSQL..."
psql --version || { echo "❌ 請先安裝PostgreSQL"; exit 1; }

# 檢查Redis
echo "檢查Redis..."
redis-cli --version || { echo "❌ 請先安裝Redis"; exit 1; }

echo ""
echo "📦 安裝後端依賴..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

echo ""
echo "📦 安裝前端依賴..."
cd ../frontend
npm install

echo ""
echo "⚙️  配置環境變量..."
cd ..
if [ ! -f config/.env ]; then
    cp config/.env.example config/.env
    echo "✅ 已創建 config/.env，請編輯填入富邦證券API憑證"
fi

echo ""
echo "🗄️  初始化數據庫..."
# 這裏可以添加數據庫初始化腳本

echo ""
echo "================================"
echo "✅ 安裝完成！"
echo ""
echo "啓動服務："
echo "  後端: cd backend && python main.py"
echo "  前端: cd frontend && npm run dev"
echo ""
echo "訪問地址："
echo "  前端: http://localhost:3000"
echo "  API文檔: http://localhost:8000/docs"
echo ""
echo "⚠️  記得先配置 config/.env 文件！"
