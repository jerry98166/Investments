"""
警報API路由
"""
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_

from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.models import User, Alert
from app.models.schemas import AlertCreate, AlertResponse

router = APIRouter()


@router.post("/", response_model=AlertResponse, status_code=status.HTTP_201_CREATED)
async def create_alert(
    alert_data: AlertCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """創建價格警報"""
    alert = Alert(
        user_id=current_user.id,
        symbol=alert_data.symbol,
        condition=alert_data.condition,
        target_price=alert_data.target_price,
        message=alert_data.message
    )
    
    db.add(alert)
    await db.commit()
    await db.refresh(alert)
    
    return alert


@router.get("/", response_model=List[AlertResponse])
async def get_alerts(
    is_active: bool = None,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """獲取警報列表"""
    query = select(Alert).where(Alert.user_id == current_user.id)
    
    if is_active is not None:
        query = query.where(Alert.is_active == is_active)
    
    query = query.order_by(Alert.created_at.desc())
    result = await db.execute(query)
    alerts = result.scalars().all()
    
    return alerts


@router.delete("/{alert_id}")
async def delete_alert(
    alert_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """刪除警報"""
    result = await db.execute(
        select(Alert).where(
            and_(Alert.id == alert_id, Alert.user_id == current_user.id)
        )
    )
    alert = result.scalar_one_or_none()
    
    if not alert:
        raise HTTPException(status_code=404, detail="警報不存在")
    
    await db.delete(alert)
    await db.commit()
    
    return {"message": "警報已刪除"}


@router.post("/{alert_id}/toggle")
async def toggle_alert(
    alert_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """切換警報狀態"""
    result = await db.execute(
        select(Alert).where(
            and_(Alert.id == alert_id, Alert.user_id == current_user.id)
        )
    )
    alert = result.scalar_one_or_none()
    
    if not alert:
        raise HTTPException(status_code=404, detail="警報不存在")
    
    alert.is_active = not alert.is_active
    await db.commit()
    
    return {"message": "警報狀態已更新", "is_active": alert.is_active}
