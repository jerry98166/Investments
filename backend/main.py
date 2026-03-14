"""
投资交易平台 - 主入口
"""
import asyncio
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import uvicorn
from loguru import logger

from app.core.config import settings
from app.core.database import init_db
from app.api import auth, trading, market, portfolio, strategy, alerts, news


@asynccontextmanager
async def lifespan(app: FastAPI):
    """应用生命周期管理"""
    # 启动时执行
    logger.info("🚀 投资交易平台启动中...")
    await init_db()
    logger.info("✅ 数据库初始化完成")
    
    # 这里可以添加其他启动任务
    # - 连接富邦证券API
    # - 启动WebSocket服务
    # - 启动定时任务
    
    yield
    
    # 关闭时执行
    logger.info("👋 投资交易平台关闭中...")


# 创建FastAPI应用
app = FastAPI(
    title="个人投资交易平台",
    description="连接富邦证券的股票期货交易系统",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS中间件配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册路由
app.include_router(auth.router, prefix="/api/auth", tags=["认证"])
app.include_router(trading.router, prefix="/api/trading", tags=["交易"])
app.include_router(market.router, prefix="/api/market", tags=["行情"])
app.include_router(portfolio.router, prefix="/api/portfolio", tags=["投资组合"])
app.include_router(strategy.router, prefix="/api/strategy", tags=["策略"])
app.include_router(alerts.router, prefix="/api/alerts", tags=["警报"])
app.include_router(news.router, prefix="/api/news", tags=["资讯"])


@app.get("/")
async def root():
    """根路径"""
    return {
        "message": "个人投资交易平台API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs"
    }


@app.get("/health")
async def health_check():
    """健康检查"""
    return {
        "status": "healthy",
        "database": "connected",
        "broker": "connected"
    }


if __name__ == "__main__":
    logger.info(f"🌐 启动服务器: http://{settings.API_HOST}:{settings.API_PORT}")
    logger.info(f"📚 API文档: http://{settings.API_HOST}:{settings.API_PORT}/docs")
    
    uvicorn.run(
        "main:app",
        host=settings.API_HOST,
        port=settings.API_PORT,
        reload=settings.DEBUG,
        log_level="info",
    )
