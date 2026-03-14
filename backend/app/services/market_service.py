"""
行情服務層
"""
from typing import List, Dict
from sqlalchemy.ext.asyncio import AsyncSession
from loguru import logger

from app.brokers.fubon import get_fubon_broker


class MarketService:
    """行情服務"""
    
    def __init__(self, db: AsyncSession):
        self.db = db
        self.broker = get_fubon_broker()
    
    async def get_quote(self, symbol: str) -> Dict:
        """獲取即時報價"""
        try:
            quote = await self.broker.get_quote(symbol)
            return quote
        except Exception as e:
            logger.error(f"獲取報價失敗: {e}")
            return None
    
    async def get_multiple_quotes(self, symbols: List[str]) -> List[Dict]:
        """獲取多個股票報價"""
        quotes = []
        for symbol in symbols:
            quote = await self.get_quote(symbol)
            if quote:
                quotes.append(quote)
        return quotes
    
    async def get_klines(self, symbol: str, timeframe: str = "1d",
                        start_date: str = None, end_date: str = None) -> List[Dict]:
        """獲取K線數據"""
        try:
            klines = await self.broker.get_klines(symbol, timeframe, start_date, end_date)
            return klines
        except Exception as e:
            logger.error(f"獲取K線數據失敗: {e}")
            return []
    
    async def get_market_depth(self, symbol: str) -> Dict:
        """獲取五檔報價"""
        try:
            depth = await self.broker.get_market_depth(symbol)
            return depth
        except Exception as e:
            logger.error(f"獲取五檔報價失敗: {e}")
            return {}
    
    async def get_tick_data(self, symbol: str, limit: int = 50) -> List[Dict]:
        """獲取逐筆成交"""
        try:
            # 這裏需要實現逐筆成交數據獲取
            ticks = []
            return ticks
        except Exception as e:
            logger.error(f"獲取逐筆成交失敗: {e}")
            return []
    
    async def search_symbols(self, keyword: str) -> List[Dict]:
        """搜索股票代碼"""
        try:
            # 這裏應該實現股票搜索功能
            # 可以從數據庫或API獲取
            results = [
                {"symbol": "2330", "name": "臺積電", "type": "stock"},
                {"symbol": "2317", "name": "鴻海", "type": "stock"},
            ]
            return results
        except Exception as e:
            logger.error(f"搜索股票失敗: {e}")
            return []
    
    async def get_market_indices(self) -> List[Dict]:
        """獲取大盤指數"""
        try:
            indices = [
                {
                    "symbol": "TAIEX",
                    "name": "加權指數",
                    "price": 17500.0,
                    "change": 125.5,
                    "change_percent": 0.72
                },
                {
                    "symbol": "OTC",
                    "name": "櫃買指數",
                    "price": 215.50,
                    "change": 1.25,
                    "change_percent": 0.58
                }
            ]
            return indices
        except Exception as e:
            logger.error(f"獲取大盤指數失敗: {e}")
            return []
