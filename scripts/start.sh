#!/bin/bash

echo "================================"
echo "🚀 投资交易平台启动脚本"
echo "================================"
echo ""

# 检查是否在正确的目录
if [ ! -d "backend" ] || [ ! -d "frontend" ]; then
    echo "❌ 错误: 请在项目根目录运行此脚本"
    exit 1
fi

# 检查配置文件
if [ ! -f "config/.env" ]; then
    echo "⚠️  警告: 未找到config/.env文件"
    echo "是否从示例创建? (y/n)"
    read -r response
    if [ "$response" = "y" ]; then
        cp config/.env.example config/.env
        echo "✅ 已创建config/.env，请编辑后重新运行"
        exit 0
    else
        echo "❌ 取消启动"
        exit 1
    fi
fi

echo "选择启动模式："
echo "1) 开发模式 (前后端分别启动)"
echo "2) Docker模式 (推荐)"
echo "3) 仅启动后端"
echo "4) 仅启动前端"
echo ""
read -p "请选择 (1-4): " choice

case $choice in
    1)
        echo ""
        echo "🔧 启动开发模式..."
        echo ""
        
        # 启动后端
        echo "📡 启动后端服务..."
        cd backend
        if [ ! -d "venv" ]; then
            echo "创建Python虚拟环境..."
            python3 -m venv venv
            source venv/bin/activate
            pip install -r requirements.txt
        else
            source venv/bin/activate
        fi
        
        # 在后台启动后端
        nohup python main.py > ../logs/backend.log 2>&1 &
        BACKEND_PID=$!
        echo "✅ 后端已启动 (PID: $BACKEND_PID)"
        cd ..
        
        # 启动前端
        echo ""
        echo "🎨 启动前端服务..."
        cd frontend
        if [ ! -d "node_modules" ]; then
            echo "安装前端依赖..."
            npm install
        fi
        
        # 在后台启动前端
        nohup npm run dev > ../logs/frontend.log 2>&1 &
        FRONTEND_PID=$!
        echo "✅ 前端已启动 (PID: $FRONTEND_PID)"
        cd ..
        
        # 保存PID
        mkdir -p logs
        echo $BACKEND_PID > logs/backend.pid
        echo $FRONTEND_PID > logs/frontend.pid
        
        echo ""
        echo "================================"
        echo "✅ 启动完成！"
        echo ""
        echo "访问地址："
        echo "  前端: http://localhost:3000"
        echo "  后端: http://localhost:8000"
        echo "  API文档: http://localhost:8000/docs"
        echo ""
        echo "日志文件："
        echo "  后端: logs/backend.log"
        echo "  前端: logs/frontend.log"
        echo ""
        echo "停止服务: ./scripts/stop.sh"
        echo "================================"
        ;;
        
    2)
        echo ""
        echo "🐳 启动Docker模式..."
        docker-compose up -d
        
        echo ""
        echo "================================"
        echo "✅ Docker启动完成！"
        echo ""
        echo "访问地址："
        echo "  http://localhost"
        echo ""
        echo "查看日志: docker-compose logs -f"
        echo "停止服务: docker-compose down"
        echo "================================"
        ;;
        
    3)
        echo ""
        echo "📡 启动后端服务..."
        cd backend
        if [ ! -d "venv" ]; then
            python3 -m venv venv
            source venv/bin/activate
            pip install -r requirements.txt
        else
            source venv/bin/activate
        fi
        python main.py
        ;;
        
    4)
        echo ""
        echo "🎨 启动前端服务..."
        cd frontend
        if [ ! -d "node_modules" ]; then
            npm install
        fi
        npm run dev
        ;;
        
    *)
        echo "❌ 无效的选择"
        exit 1
        ;;
esac
