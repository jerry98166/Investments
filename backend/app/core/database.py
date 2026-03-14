"""
数据库配置与连接
"""
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import declarative_base
from loguru import logger

from app.core.config import settings

# 創建異步引擎
# 處理不同資料庫的連接字串
db_url = settings.DATABASE_URL
if "postgresql://" in db_url and "postgresql+asyncpg://" not in db_url:
    db_url = db_url.replace("postgresql://", "postgresql+asyncpg://")

engine_config = {
    "echo": settings.DEBUG,
    "future": True,
}

# SQLite 不支持 pool_size 和 max_overflow
if not db_url.startswith("sqlite"):
    engine_config["pool_size"] = 10
    engine_config["max_overflow"] = 20
else:
    # SQLite 需要特殊配置
    engine_config["connect_args"] = {"check_same_thread": False}

engine = create_async_engine(db_url, **engine_config)

# 創建會話工廠
AsyncSessionLocal = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False,
)

# 宣告基礎類別
Base = declarative_base()


async def init_db():
    """初始化資料庫"""
    try:
        async with engine.begin() as conn:
            # 創建所有表
            await conn.run_sync(Base.metadata.create_all)
        logger.info("✅ 資料庫初始化成功")
    except Exception as e:
        logger.error(f"❌ 資料庫初始化失敗: {e}")
        raise


async def get_db() -> AsyncSession:
    """獲取資料庫會話"""
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()
