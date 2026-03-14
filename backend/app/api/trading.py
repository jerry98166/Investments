"""
交易API路由
"""
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_

from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.models import User, Order, OrderStatus
from app.models.schemas import OrderCreate, OrderResponse, OrderCancel
from app.services.trading_service import TradingService

router = APIRouter()


@router.post("/orders", response_model=OrderResponse, status_code=status.HTTP_201_CREATED)
async def create_order(
    order_data: OrderCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """創建訂單（下單）"""
    trading_service = TradingService(db)
    order = await trading_service.place_order(current_user.id, order_data)
    return order


@router.get("/orders", response_model=List[OrderResponse])
async def get_orders(
    status: str = None,
    symbol: str = None,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """獲取訂單列表"""
    query = select(Order).where(Order.user_id == current_user.id)
    
    if status:
        query = query.where(Order.status == status)
    
    if symbol:
        query = query.where(Order.symbol == symbol)
    
    query = query.order_by(Order.created_at.desc())
    result = await db.execute(query)
    orders = result.scalars().all()
    
    return orders


@router.get("/orders/{order_id}", response_model=OrderResponse)
async def get_order(
    order_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """獲取單個訂單詳情"""
    result = await db.execute(
        select(Order).where(
            and_(Order.id == order_id, Order.user_id == current_user.id)
        )
    )
    order = result.scalar_one_or_none()
    
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="訂單不存在"
        )
    
    return order


@router.post("/orders/{order_id}/cancel")
async def cancel_order(
    order_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """取消訂單"""
    trading_service = TradingService(db)
    success = await trading_service.cancel_order(current_user.id, order_id)
    
    if not success:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="取消訂單失敗"
        )
    
    return {"message": "訂單已取消", "order_id": order_id}


@router.get("/positions")
async def get_positions(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """獲取當前持倉"""
    trading_service = TradingService(db)
    positions = await trading_service.get_positions(current_user.id)
    return positions


@router.get("/account")
async def get_account_info(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """獲取賬戶信息"""
    trading_service = TradingService(db)
    account_info = await trading_service.get_account_info(current_user.id)
    return account_info
