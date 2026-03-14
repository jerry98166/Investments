"""
新闻API路由
"""
from typing import List
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_

from app.core.database import get_db
from app.api.auth import get_current_user
from app.models.models import User, News
from app.models.schemas import NewsResponse

router = APIRouter()


@router.get("/", response_model=List[NewsResponse])
async def get_news(
    symbol: str = None,
    limit: int = Query(20, ge=1, le=100),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """获取财经新闻"""
    query = select(News)
    
    if symbol:
        query = query.where(News.symbols.contains(symbol))
    
    query = query.order_by(News.published_at.desc()).limit(limit)
    result = await db.execute(query)
    news_list = result.scalars().all()
    
    return news_list


@router.get("/{news_id}", response_model=NewsResponse)
async def get_news_detail(
    news_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """获取新闻详情"""
    result = await db.execute(select(News).where(News.id == news_id))
    news = result.scalar_one_or_none()
    
    if not news:
        return {"message": "新闻不存在"}
    
    return news


@router.get("/search/")
async def search_news(
    keyword: str = Query(..., min_length=1),
    limit: int = Query(20, ge=1, le=100),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """搜索新闻"""
    query = select(News).where(
        or_(
            News.title.contains(keyword),
            News.content.contains(keyword)
        )
    ).order_by(News.published_at.desc()).limit(limit)
    
    result = await db.execute(query)
    news_list = result.scalars().all()
    
    return news_list
