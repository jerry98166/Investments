#!/bin/bash

echo "🚀 投资交易平台安装脚本"
echo "================================"

# 检查Python版本
echo "检查Python版本..."
python3 --version || { echo "❌ 请先安装Python 3.10+"; exit 1; }

# 检查Node.js版本
echo "检查Node.js版本..."
node --version || { echo "❌ 请先安装Node.js 18+"; exit 1; }

# 检查PostgreSQL
echo "检查PostgreSQL..."
psql --version || { echo "❌ 请先安装PostgreSQL"; exit 1; }

# 检查Redis
echo "检查Redis..."
redis-cli --version || { echo "❌ 请先安装Redis"; exit 1; }

echo ""
echo "📦 安装后端依赖..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

echo ""
echo "📦 安装前端依赖..."
cd ../frontend
npm install

echo ""
echo "⚙️  配置环境变量..."
cd ..
if [ ! -f config/.env ]; then
    cp config/.env.example config/.env
    echo "✅ 已创建 config/.env，请编辑填入富邦证券API凭证"
fi

echo ""
echo "🗄️  初始化数据库..."
# 这里可以添加数据库初始化脚本

echo ""
echo "================================"
echo "✅ 安装完成！"
echo ""
echo "启动服务："
echo "  后端: cd backend && python main.py"
echo "  前端: cd frontend && npm run dev"
echo ""
echo "访问地址："
echo "  前端: http://localhost:3000"
echo "  API文档: http://localhost:8000/docs"
echo ""
echo "⚠️  记得先配置 config/.env 文件！"
