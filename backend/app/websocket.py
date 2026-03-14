"""
WebSocket服务 - 实时行情推送
"""
import asyncio
from typing import Set
from fastapi import WebSocket, WebSocketDisconnect
from loguru import logger


class ConnectionManager:
    """WebSocket连接管理器"""
    
    def __init__(self):
        self.active_connections: Set[WebSocket] = set()
        self.subscriptions: dict[str, Set[WebSocket]] = {}
    
    async def connect(self, websocket: WebSocket):
        """接受WebSocket连接"""
        await websocket.accept()
        self.active_connections.add(websocket)
        logger.info(f"新的WebSocket连接，当前连接数: {len(self.active_connections)}")
    
    def disconnect(self, websocket: WebSocket):
        """断开WebSocket连接"""
        self.active_connections.discard(websocket)
        # 从所有订阅中移除
        for symbol in list(self.subscriptions.keys()):
            self.subscriptions[symbol].discard(websocket)
            if not self.subscriptions[symbol]:
                del self.subscriptions[symbol]
        logger.info(f"WebSocket断开，当前连接数: {len(self.active_connections)}")
    
    def subscribe(self, websocket: WebSocket, symbol: str):
        """订阅股票"""
        if symbol not in self.subscriptions:
            self.subscriptions[symbol] = set()
        self.subscriptions[symbol].add(websocket)
        logger.info(f"订阅: {symbol}")
    
    def unsubscribe(self, websocket: WebSocket, symbol: str):
        """取消订阅"""
        if symbol in self.subscriptions:
            self.subscriptions[symbol].discard(websocket)
            if not self.subscriptions[symbol]:
                del self.subscriptions[symbol]
        logger.info(f"取消订阅: {symbol}")
    
    async def broadcast(self, symbol: str, data: dict):
        """广播消息给订阅者"""
        if symbol in self.subscriptions:
            disconnected = set()
            for websocket in self.subscriptions[symbol]:
                try:
                    await websocket.send_json(data)
                except Exception as e:
                    logger.error(f"发送消息失败: {e}")
                    disconnected.add(websocket)
            
            # 移除断开的连接
            for websocket in disconnected:
                self.disconnect(websocket)


# 全局连接管理器
manager = ConnectionManager()


async def websocket_endpoint(websocket: WebSocket):
    """WebSocket端点"""
    await manager.connect(websocket)
    
    try:
        while True:
            # 接收客户端消息
            data = await websocket.receive_json()
            action = data.get("action")
            
            if action == "subscribe":
                symbols = data.get("symbols", [])
                for symbol in symbols:
                    manager.subscribe(websocket, symbol)
                await websocket.send_json({
                    "type": "subscribed",
                    "symbols": symbols
                })
            
            elif action == "unsubscribe":
                symbols = data.get("symbols", [])
                for symbol in symbols:
                    manager.unsubscribe(websocket, symbol)
                await websocket.send_json({
                    "type": "unsubscribed",
                    "symbols": symbols
                })
            
            elif action == "ping":
                await websocket.send_json({"type": "pong"})
    
    except WebSocketDisconnect:
        manager.disconnect(websocket)
    except Exception as e:
        logger.error(f"WebSocket错误: {e}")
        manager.disconnect(websocket)


async def quote_broadcaster():
    """定期广播行情（示例）"""
    while True:
        # 这里应该从富邦API获取实时行情
        # 然后广播给订阅者
        await asyncio.sleep(1)
