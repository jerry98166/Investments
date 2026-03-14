"""
行情服务层
"""
from typing import List, Dict
from sqlalchemy.ext.asyncio import AsyncSession
from loguru import logger

from app.brokers.fubon import get_fubon_broker


class MarketService:
    """行情服务"""
    
    def __init__(self, db: AsyncSession):
        self.db = db
        self.broker = get_fubon_broker()
    
    async def get_quote(self, symbol: str) -> Dict:
        """获取即时报价"""
        try:
            quote = await self.broker.get_quote(symbol)
            return quote
        except Exception as e:
            logger.error(f"获取报价失败: {e}")
            return None
    
    async def get_multiple_quotes(self, symbols: List[str]) -> List[Dict]:
        """获取多个股票报价"""
        quotes = []
        for symbol in symbols:
            quote = await self.get_quote(symbol)
            if quote:
                quotes.append(quote)
        return quotes
    
    async def get_klines(self, symbol: str, timeframe: str = "1d",
                        start_date: str = None, end_date: str = None) -> List[Dict]:
        """获取K线数据"""
        try:
            klines = await self.broker.get_klines(symbol, timeframe, start_date, end_date)
            return klines
        except Exception as e:
            logger.error(f"获取K线数据失败: {e}")
            return []
    
    async def get_market_depth(self, symbol: str) -> Dict:
        """获取五档报价"""
        try:
            depth = await self.broker.get_market_depth(symbol)
            return depth
        except Exception as e:
            logger.error(f"获取五档报价失败: {e}")
            return {}
    
    async def get_tick_data(self, symbol: str, limit: int = 50) -> List[Dict]:
        """获取逐笔成交"""
        try:
            # 这里需要实现逐笔成交数据获取
            ticks = []
            return ticks
        except Exception as e:
            logger.error(f"获取逐笔成交失败: {e}")
            return []
    
    async def search_symbols(self, keyword: str) -> List[Dict]:
        """搜索股票代码"""
        try:
            # 这里应该实现股票搜索功能
            # 可以从数据库或API获取
            results = [
                {"symbol": "2330", "name": "台积电", "type": "stock"},
                {"symbol": "2317", "name": "鸿海", "type": "stock"},
            ]
            return results
        except Exception as e:
            logger.error(f"搜索股票失败: {e}")
            return []
    
    async def get_market_indices(self) -> List[Dict]:
        """获取大盘指数"""
        try:
            indices = [
                {
                    "symbol": "TAIEX",
                    "name": "加权指数",
                    "price": 17500.0,
                    "change": 125.5,
                    "change_percent": 0.72
                },
                {
                    "symbol": "OTC",
                    "name": "柜买指数",
                    "price": 215.50,
                    "change": 1.25,
                    "change_percent": 0.58
                }
            ]
            return indices
        except Exception as e:
            logger.error(f"获取大盘指数失败: {e}")
            return []
