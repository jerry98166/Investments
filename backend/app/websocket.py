"""
WebSocket服務 - 實時行情推送
"""
import asyncio
from typing import Set
from fastapi import WebSocket, WebSocketDisconnect
from loguru import logger


class ConnectionManager:
    """WebSocket連接管理器"""
    
    def __init__(self):
        self.active_connections: Set[WebSocket] = set()
        self.subscriptions: dict[str, Set[WebSocket]] = {}
    
    async def connect(self, websocket: WebSocket):
        """接受WebSocket連接"""
        await websocket.accept()
        self.active_connections.add(websocket)
        logger.info(f"新的WebSocket連接，當前連接數: {len(self.active_connections)}")
    
    def disconnect(self, websocket: WebSocket):
        """斷開WebSocket連接"""
        self.active_connections.discard(websocket)
        # 從所有訂閱中移除
        for symbol in list(self.subscriptions.keys()):
            self.subscriptions[symbol].discard(websocket)
            if not self.subscriptions[symbol]:
                del self.subscriptions[symbol]
        logger.info(f"WebSocket斷開，當前連接數: {len(self.active_connections)}")
    
    def subscribe(self, websocket: WebSocket, symbol: str):
        """訂閱股票"""
        if symbol not in self.subscriptions:
            self.subscriptions[symbol] = set()
        self.subscriptions[symbol].add(websocket)
        logger.info(f"訂閱: {symbol}")
    
    def unsubscribe(self, websocket: WebSocket, symbol: str):
        """取消訂閱"""
        if symbol in self.subscriptions:
            self.subscriptions[symbol].discard(websocket)
            if not self.subscriptions[symbol]:
                del self.subscriptions[symbol]
        logger.info(f"取消訂閱: {symbol}")
    
    async def broadcast(self, symbol: str, data: dict):
        """廣播消息給訂閱者"""
        if symbol in self.subscriptions:
            disconnected = set()
            for websocket in self.subscriptions[symbol]:
                try:
                    await websocket.send_json(data)
                except Exception as e:
                    logger.error(f"發送消息失敗: {e}")
                    disconnected.add(websocket)
            
            # 移除斷開的連接
            for websocket in disconnected:
                self.disconnect(websocket)


# 全局連接管理器
manager = ConnectionManager()


async def websocket_endpoint(websocket: WebSocket):
    """WebSocket端點"""
    await manager.connect(websocket)
    
    try:
        while True:
            # 接收客戶端消息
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
        logger.error(f"WebSocket錯誤: {e}")
        manager.disconnect(websocket)


async def quote_broadcaster():
    """定期廣播行情（示例）"""
    while True:
        # 這裏應該從富邦API獲取實時行情
        # 然後廣播給訂閱者
        await asyncio.sleep(1)
