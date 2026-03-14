"""
策略API路由
"""
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_

from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.models import User, Strategy
from app.models.schemas import StrategyCreate, StrategyResponse, BacktestRequest, BacktestResult
from app.services.strategy_service import StrategyService

router = APIRouter()


@router.post("/", response_model=StrategyResponse, status_code=status.HTTP_201_CREATED)
async def create_strategy(
    strategy_data: StrategyCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """创建交易策略"""
    strategy = Strategy(
        user_id=current_user.id,
        name=strategy_data.name,
        description=strategy_data.description,
        code=strategy_data.code,
        parameters=str(strategy_data.parameters) if strategy_data.parameters else None
    )
    
    db.add(strategy)
    await db.commit()
    await db.refresh(strategy)
    
    return strategy


@router.get("/", response_model=List[StrategyResponse])
async def get_strategies(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """获取策略列表"""
    result = await db.execute(
        select(Strategy).where(Strategy.user_id == current_user.id).order_by(Strategy.created_at.desc())
    )
    strategies = result.scalars().all()
    return strategies


@router.get("/{strategy_id}", response_model=StrategyResponse)
async def get_strategy(
    strategy_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """获取策略详情"""
    result = await db.execute(
        select(Strategy).where(
            and_(Strategy.id == strategy_id, Strategy.user_id == current_user.id)
        )
    )
    strategy = result.scalar_one_or_none()
    
    if not strategy:
        raise HTTPException(status_code=404, detail="策略不存在")
    
    return strategy


@router.post("/{strategy_id}/backtest", response_model=BacktestResult)
async def run_backtest(
    strategy_id: int,
    backtest_data: BacktestRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """运行策略回测"""
    # 验证策略存在
    result = await db.execute(
        select(Strategy).where(
            and_(Strategy.id == strategy_id, Strategy.user_id == current_user.id)
        )
    )
    strategy = result.scalar_one_or_none()
    
    if not strategy:
        raise HTTPException(status_code=404, detail="策略不存在")
    
    # 运行回测
    strategy_service = StrategyService(db)
    backtest_result = await strategy_service.run_backtest(strategy, backtest_data)
    
    return backtest_result


@router.post("/{strategy_id}/activate")
async def activate_strategy(
    strategy_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """启动策略（开始自动交易）"""
    result = await db.execute(
        select(Strategy).where(
            and_(Strategy.id == strategy_id, Strategy.user_id == current_user.id)
        )
    )
    strategy = result.scalar_one_or_none()
    
    if not strategy:
        raise HTTPException(status_code=404, detail="策略不存在")
    
    strategy.is_active = True
    await db.commit()
    
    return {"message": "策略已启动", "strategy_id": strategy_id}


@router.post("/{strategy_id}/deactivate")
async def deactivate_strategy(
    strategy_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """停止策略"""
    result = await db.execute(
        select(Strategy).where(
            and_(Strategy.id == strategy_id, Strategy.user_id == current_user.id)
        )
    )
    strategy = result.scalar_one_or_none()
    
    if not strategy:
        raise HTTPException(status_code=404, detail="策略不存在")
    
    strategy.is_active = False
    await db.commit()
    
    return {"message": "策略已停止", "strategy_id": strategy_id}


@router.delete("/{strategy_id}")
async def delete_strategy(
    strategy_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """删除策略"""
    result = await db.execute(
        select(Strategy).where(
            and_(Strategy.id == strategy_id, Strategy.user_id == current_user.id)
        )
    )
    strategy = result.scalar_one_or_none()
    
    if not strategy:
        raise HTTPException(status_code=404, detail="策略不存在")
    
    await db.delete(strategy)
    await db.commit()
    
    return {"message": "策略已删除"}
