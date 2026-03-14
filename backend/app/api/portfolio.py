"""
投資組合API路由
"""
from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.models import User, Portfolio
from app.models.schemas import PortfolioResponse, PortfolioSummary
from app.services.portfolio_service import PortfolioService

router = APIRouter()


@router.get("/positions", response_model=List[PortfolioResponse])
async def get_all_positions(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """獲取所有持倉"""
    result = await db.execute(
        select(Portfolio).where(Portfolio.user_id == current_user.id)
    )
    positions = result.scalars().all()
    
    # 計算盈虧百分比
    response = []
    for pos in positions:
        pos_dict = {
            "id": pos.id,
            "symbol": pos.symbol,
            "product_type": pos.product_type,
            "quantity": pos.quantity,
            "avg_price": pos.avg_price,
            "current_price": pos.current_price,
            "market_value": pos.market_value,
            "cost_basis": pos.cost_basis,
            "unrealized_pnl": pos.unrealized_pnl,
            "realized_pnl": pos.realized_pnl,
            "pnl_percentage": (pos.unrealized_pnl / pos.cost_basis * 100) if pos.cost_basis > 0 else 0
        }
        response.append(pos_dict)
    
    return response


@router.get("/summary", response_model=PortfolioSummary)
async def get_portfolio_summary(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """獲取投資組合摘要"""
    portfolio_service = PortfolioService(db)
    summary = await portfolio_service.get_portfolio_summary(current_user.id)
    return summary


@router.get("/performance")
async def get_performance(
    period: str = "1m",  # 1d, 1w, 1m, 3m, 1y, all
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """獲取投資績效"""
    portfolio_service = PortfolioService(db)
    performance = await portfolio_service.get_performance(current_user.id, period)
    return performance


@router.get("/allocation")
async def get_asset_allocation(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """獲取資產配置分析"""
    portfolio_service = PortfolioService(db)
    allocation = await portfolio_service.get_asset_allocation(current_user.id)
    return allocation


@router.get("/risk")
async def get_risk_metrics(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """獲取風險指標"""
    portfolio_service = PortfolioService(db)
    risk_metrics = await portfolio_service.calculate_risk_metrics(current_user.id)
    return risk_metrics
