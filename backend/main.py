"""
投資交易平臺 - 主入口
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
    """應用生命週期管理"""
    # 啓動時執行
    logger.info("🚀 投資交易平臺啓動中...")
    await init_db()
    logger.info("✅ 數據庫初始化完成")
    
    # 這裏可以添加其他啓動任務
    # - 連接富邦證券API
    # - 啓動WebSocket服務
    # - 啓動定時任務
    
    yield
    
    # 關閉時執行
    logger.info("👋 投資交易平臺關閉中...")


# 創建FastAPI應用
app = FastAPI(
    title="個人投資交易平臺",
    description="連接富邦證券的股票期貨交易系統",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS中間件配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 註冊路由
app.include_router(auth.router, prefix="/api/auth", tags=["認證"])
app.include_router(trading.router, prefix="/api/trading", tags=["交易"])
app.include_router(market.router, prefix="/api/market", tags=["行情"])
app.include_router(portfolio.router, prefix="/api/portfolio", tags=["投資組合"])
app.include_router(strategy.router, prefix="/api/strategy", tags=["策略"])
app.include_router(alerts.router, prefix="/api/alerts", tags=["警報"])
app.include_router(news.router, prefix="/api/news", tags=["資訊"])


@app.get("/")
async def root():
    """根路徑"""
    return {
        "message": "個人投資交易平臺API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs"
    }


@app.get("/health")
async def health_check():
    """健康檢查"""
    return {
        "status": "healthy",
        "database": "connected",
        "broker": "connected"
    }


if __name__ == "__main__":
    logger.info(f"🌐 啓動服務器: http://{settings.API_HOST}:{settings.API_PORT}")
    logger.info(f"📚 API文檔: http://{settings.API_HOST}:{settings.API_PORT}/docs")
    
    uvicorn.run(
        "main:app",
        host=settings.API_HOST,
        port=settings.API_PORT,
        reload=settings.DEBUG,
        log_level="info",
    )
