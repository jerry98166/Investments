"""
資料庫初始化腳本
用於創建所有資料表和初始數據
"""
import asyncio
from loguru import logger

from app.core.database import init_db, AsyncSessionLocal, Base, engine
from app.models.models import User
from app.core.security import get_password_hash


async def create_tables():
    """創建所有資料表"""
    try:
        logger.info("🔨 開始創建資料表...")
        async with engine.begin() as conn:
            # 刪除所有表（開發環境使用，生產環境請謹慎）
            # await conn.run_sync(Base.metadata.drop_all)
            
            # 創建所有表
            await conn.run_sync(Base.metadata.create_all)
        
        logger.success("✅ 資料表創建成功！")
        return True
    except Exception as e:
        logger.error(f"❌ 資料表創建失敗: {e}")
        return False


async def create_demo_user():
    """創建示範用戶"""
    try:
        async with AsyncSessionLocal() as session:
            # 檢查 demo 用戶是否已存在
            from sqlalchemy import select
            result = await session.execute(
                select(User).where(User.username == "demo")
            )
            existing_user = result.scalar_one_or_none()
            
            if existing_user:
                logger.info("ℹ️  示範用戶已存在，跳過創建")
                return
            
            # 創建示範用戶
            demo_user = User(
                username="demo",
                email="demo@example.com",
                full_name="示範用戶",
                hashed_password=get_password_hash("123456"),
                is_active=True,
                is_admin=False
            )
            
            session.add(demo_user)
            await session.commit()
            
            logger.success("✅ 示範用戶創建成功！")
            logger.info("📝 示範帳號: demo")
            logger.info("📝 示範密碼: 123456")
            
    except Exception as e:
        logger.error(f"❌ 示範用戶創建失敗: {e}")


async def main():
    """主函數"""
    logger.info("=" * 60)
    logger.info("🚀 開始初始化資料庫")
    logger.info("=" * 60)
    
    # 1. 創建資料表
    if not await create_tables():
        return
    
    # 2. 創建示範用戶
    await create_demo_user()
    
    logger.info("=" * 60)
    logger.info("✅ 資料庫初始化完成！")
    logger.info("=" * 60)


if __name__ == "__main__":
    asyncio.run(main())
