#!/bin/bash

echo "================================"
echo "⏹️  停止投资交易平台"
echo "================================"

# 检查PID文件
if [ -f "logs/backend.pid" ]; then
    BACKEND_PID=$(cat logs/backend.pid)
    echo "停止后端服务 (PID: $BACKEND_PID)..."
    kill $BACKEND_PID 2>/dev/null
    rm logs/backend.pid
    echo "✅ 后端已停止"
fi

if [ -f "logs/frontend.pid" ]; then
    FRONTEND_PID=$(cat logs/frontend.pid)
    echo "停止前端服务 (PID: $FRONTEND_PID)..."
    kill $FRONTEND_PID 2>/dev/null
    rm logs/frontend.pid
    echo "✅ 前端已停止"
fi

# 确保所有相关进程都停止
pkill -f "python main.py" 2>/dev/null
pkill -f "npm run dev" 2>/dev/null

echo ""
echo "================================"
echo "✅ 所有服务已停止"
echo "================================"
