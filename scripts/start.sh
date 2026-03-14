#!/bin/bash

echo "================================"
echo "🚀 投資交易平臺啓動腳本"
echo "================================"
echo ""

# 檢查是否在正確的目錄
if [ ! -d "backend" ] || [ ! -d "frontend" ]; then
    echo "❌ 錯誤: 請在項目根目錄運行此腳本"
    exit 1
fi

# 檢查配置文件
if [ ! -f "config/.env" ]; then
    echo "⚠️  警告: 未找到config/.env文件"
    echo "是否從示例創建? (y/n)"
    read -r response
    if [ "$response" = "y" ]; then
        cp config/.env.example config/.env
        echo "✅ 已創建config/.env，請編輯後重新運行"
        exit 0
    else
        echo "❌ 取消啓動"
        exit 1
    fi
fi

echo "選擇啓動模式："
echo "1) 開發模式 (前後端分別啓動)"
echo "2) Docker模式 (推薦)"
echo "3) 僅啓動後端"
echo "4) 僅啓動前端"
echo ""
read -p "請選擇 (1-4): " choice

case $choice in
    1)
        echo ""
        echo "🔧 啓動開發模式..."
        echo ""
        
        # 啓動後端
        echo "📡 啓動後端服務..."
        cd backend
        if [ ! -d "venv" ]; then
            echo "創建Python虛擬環境..."
            python3 -m venv venv
            source venv/bin/activate
            pip install -r requirements.txt
        else
            source venv/bin/activate
        fi
        
        # 在後臺啓動後端
        nohup python main.py > ../logs/backend.log 2>&1 &
        BACKEND_PID=$!
        echo "✅ 後端已啓動 (PID: $BACKEND_PID)"
        cd ..
        
        # 啓動前端
        echo ""
        echo "🎨 啓動前端服務..."
        cd frontend
        if [ ! -d "node_modules" ]; then
            echo "安裝前端依賴..."
            npm install
        fi
        
        # 在後臺啓動前端
        nohup npm run dev > ../logs/frontend.log 2>&1 &
        FRONTEND_PID=$!
        echo "✅ 前端已啓動 (PID: $FRONTEND_PID)"
        cd ..
        
        # 保存PID
        mkdir -p logs
        echo $BACKEND_PID > logs/backend.pid
        echo $FRONTEND_PID > logs/frontend.pid
        
        echo ""
        echo "================================"
        echo "✅ 啓動完成！"
        echo ""
        echo "訪問地址："
        echo "  前端: http://localhost:3000"
        echo "  後端: http://localhost:8000"
        echo "  API文檔: http://localhost:8000/docs"
        echo ""
        echo "日誌文件："
        echo "  後端: logs/backend.log"
        echo "  前端: logs/frontend.log"
        echo ""
        echo "停止服務: ./scripts/stop.sh"
        echo "================================"
        ;;
        
    2)
        echo ""
        echo "🐳 啓動Docker模式..."
        docker-compose up -d
        
        echo ""
        echo "================================"
        echo "✅ Docker啓動完成！"
        echo ""
        echo "訪問地址："
        echo "  http://localhost"
        echo ""
        echo "查看日誌: docker-compose logs -f"
        echo "停止服務: docker-compose down"
        echo "================================"
        ;;
        
    3)
        echo ""
        echo "📡 啓動後端服務..."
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
        echo "🎨 啓動前端服務..."
        cd frontend
        if [ ! -d "node_modules" ]; then
            npm install
        fi
        npm run dev
        ;;
        
    *)
        echo "❌ 無效的選擇"
        exit 1
        ;;
esac
