"""
行情API路由
"""
from typing import List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.models import User
from app.models.schemas import Quote, Kline, MarketDataRequest
from app.services.market_service import MarketService

router = APIRouter()


@router.get("/quote/{symbol}", response_model=Quote)
async def get_quote(
    symbol: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """获取即时报价"""
    market_service = MarketService(db)
    quote = await market_service.get_quote(symbol)
    
    if not quote:
        raise HTTPException(status_code=404, detail="找不到该股票代码")
    
    return quote


@router.get("/quotes", response_model=List[Quote])
async def get_multiple_quotes(
    symbols: str = Query(..., description="股票代码，逗号分隔"),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """获取多个股票的即时报价"""
    symbol_list = [s.strip() for s in symbols.split(",")]
    market_service = MarketService(db)
    quotes = await market_service.get_multiple_quotes(symbol_list)
    return quotes


@router.post("/klines", response_model=List[Kline])
async def get_klines(
    request: MarketDataRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """获取K线数据"""
    market_service = MarketService(db)
    klines = await market_service.get_klines(
        symbol=request.symbol,
        timeframe=request.timeframe,
        start_date=request.start_date,
        end_date=request.end_date
    )
    return klines


@router.get("/depth/{symbol}")
async def get_market_depth(
    symbol: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """获取五档报价（盘口数据）"""
    market_service = MarketService(db)
    depth = await market_service.get_market_depth(symbol)
    return depth


@router.get("/ticks/{symbol}")
async def get_tick_data(
    symbol: str,
    limit: int = Query(50, ge=1, le=500),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """获取逐笔成交数据"""
    market_service = MarketService(db)
    ticks = await market_service.get_tick_data(symbol, limit)
    return ticks


@router.get("/search")
async def search_symbols(
    keyword: str = Query(..., min_length=1),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """搜索股票/期货代码"""
    market_service = MarketService(db)
    results = await market_service.search_symbols(keyword)
    return results


@router.get("/index")
async def get_market_index(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """获取大盘指数（加权指数、柜买指数等）"""
    market_service = MarketService(db)
    indices = await market_service.get_market_indices()
    return indices
