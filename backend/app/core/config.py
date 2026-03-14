"""
核心配置文件
"""
from typing import List, Optional
from pydantic_settings import BaseSettings
from pydantic import Field


class Settings(BaseSettings):
    """應用配置"""
    
    # 基礎配置
    APP_NAME: str = "個人投資交易平台"
    VERSION: str = "1.0.0"
    DEBUG: bool = True
    
    # API配置
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8000
    ALLOWED_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:5173"]
    
    # 安全配置
    SECRET_KEY: str = Field(default="change-this-secret-key-in-production")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # 資料庫配置（預設使用 SQLite，不需要額外安裝資料庫）
    DATABASE_URL: str = Field(default="sqlite+aiosqlite:///./investment.db")
    REDIS_URL: str = Field(default="redis://localhost:6379/0")
    
    # 富邦證券API配置
    FUBON_API_KEY: str = Field(default="")
    FUBON_SECRET_KEY: str = Field(default="")
    FUBON_ACCOUNT: str = Field(default="")
    FUBON_CA_PASSWORD: str = Field(default="")
    FUBON_API_ENV: str = Field(default="sandbox")  # sandbox or production
    
    # WebSocket配置
    WS_HOST: str = "0.0.0.0"
    WS_PORT: int = 8001
    
    # 郵件配置
    SMTP_HOST: Optional[str] = None
    SMTP_PORT: Optional[int] = 587
    SMTP_USER: Optional[str] = None
    SMTP_PASSWORD: Optional[str] = None
    
    # Line Notify
    LINE_NOTIFY_TOKEN: Optional[str] = None
    
    # 日志配置
    LOG_LEVEL: str = "INFO"
    LOG_FILE: str = "logs/app.log"
    
    # 交易配置
    MAX_POSITION_SIZE: int = 1000000  # 新台币
    RISK_PER_TRADE: float = 0.02
    MAX_DAILY_LOSS: int = 50000
    
    # 回测配置
    BACKTEST_START_DATE: str = "2020-01-01"
    BACKTEST_INITIAL_CAPITAL: int = 1000000
    
    # 功能开关
    ENABLE_AUTO_TRADING: bool = False
    ENABLE_PRICE_ALERT: bool = True
    ENABLE_NEWS_CRAWLER: bool = True
    
    class Config:
        env_file = "../config/.env"
        case_sensitive = True


settings = Settings()
