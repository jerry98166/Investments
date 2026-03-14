"""
數據庫模型定義
"""
from datetime import datetime
from sqlalchemy import Column, String, Integer, Float, DateTime, Boolean, Enum as SQLEnum, ForeignKey, Text
from sqlalchemy.orm import relationship
import enum

from app.core.database import Base


class OrderType(str, enum.Enum):
    """訂單類型"""
    MARKET = "market"  # 市價
    LIMIT = "limit"    # 限價
    STOP = "stop"      # 停損
    STOP_LIMIT = "stop_limit"  # 停損限價


class OrderSide(str, enum.Enum):
    """買賣方向"""
    BUY = "buy"
    SELL = "sell"


class OrderStatus(str, enum.Enum):
    """訂單狀態"""
    PENDING = "pending"      # 待處理
    SUBMITTED = "submitted"  # 已提交
    PARTIAL = "partial"      # 部分成交
    FILLED = "filled"        # 全部成交
    CANCELLED = "cancelled"  # 已取消
    REJECTED = "rejected"    # 已拒絕


class ProductType(str, enum.Enum):
    """商品類型"""
    STOCK = "stock"     # 股票
    FUTURES = "futures" # 期貨
    OPTIONS = "options" # 選擇權


class User(Base):
    """用戶模型"""
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(100))
    is_active = Column(Boolean, default=True)
    is_admin = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # 關聯
    portfolios = relationship("Portfolio", back_populates="user")
    orders = relationship("Order", back_populates="user")
    strategies = relationship("Strategy", back_populates="user")
    alerts = relationship("Alert", back_populates="user")


class BrokerAccount(Base):
    """券商賬戶"""
    __tablename__ = "broker_accounts"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    broker_name = Column(String(50), default="富邦證券")
    account_number = Column(String(50), nullable=False)
    api_key = Column(String(255))
    encrypted_secret = Column(Text)  # 加密後的密鑰
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class Portfolio(Base):
    """投資組合"""
    __tablename__ = "portfolios"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    symbol = Column(String(20), nullable=False)  # 股票/期貨代碼
    product_type = Column(SQLEnum(ProductType), nullable=False)
    quantity = Column(Integer, default=0)
    avg_price = Column(Float, default=0.0)
    current_price = Column(Float, default=0.0)
    market_value = Column(Float, default=0.0)
    cost_basis = Column(Float, default=0.0)
    unrealized_pnl = Column(Float, default=0.0)
    realized_pnl = Column(Float, default=0.0)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # 關聯
    user = relationship("User", back_populates="portfolios")


class Order(Base):
    """訂單"""
    __tablename__ = "orders"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    symbol = Column(String(20), nullable=False, index=True)
    product_type = Column(SQLEnum(ProductType), nullable=False)
    order_type = Column(SQLEnum(OrderType), nullable=False)
    side = Column(SQLEnum(OrderSide), nullable=False)
    quantity = Column(Integer, nullable=False)
    price = Column(Float)
    stop_price = Column(Float)
    filled_quantity = Column(Integer, default=0)
    avg_filled_price = Column(Float)
    status = Column(SQLEnum(OrderStatus), default=OrderStatus.PENDING)
    order_id = Column(String(50), unique=True)  # 券商訂單ID
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # 關聯
    user = relationship("User", back_populates="orders")


class Trade(Base):
    """成交記錄"""
    __tablename__ = "trades"
    
    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id"))
    symbol = Column(String(20), nullable=False)
    side = Column(SQLEnum(OrderSide), nullable=False)
    quantity = Column(Integer, nullable=False)
    price = Column(Float, nullable=False)
    commission = Column(Float, default=0.0)
    tax = Column(Float, default=0.0)
    total_amount = Column(Float, nullable=False)
    trade_time = Column(DateTime, default=datetime.utcnow)


class Strategy(Base):
    """交易策略"""
    __tablename__ = "strategies"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String(100), nullable=False)
    description = Column(Text)
    code = Column(Text)  # Python策略代碼
    parameters = Column(Text)  # JSON格式的策略參數
    is_active = Column(Boolean, default=False)
    backtest_result = Column(Text)  # JSON格式的回測結果
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # 關聯
    user = relationship("User", back_populates="strategies")


class Alert(Base):
    """價格警報"""
    __tablename__ = "alerts"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    symbol = Column(String(20), nullable=False, index=True)
    condition = Column(String(50))  # >, <, >=, <=, ==
    target_price = Column(Float, nullable=False)
    message = Column(Text)
    is_active = Column(Boolean, default=True)
    is_triggered = Column(Boolean, default=False)
    triggered_at = Column(DateTime)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # 關聯
    user = relationship("User", back_populates="alerts")


class MarketData(Base):
    """市場數據（K線）"""
    __tablename__ = "market_data"
    
    id = Column(Integer, primary_key=True, index=True)
    symbol = Column(String(20), nullable=False, index=True)
    timeframe = Column(String(10))  # 1m, 5m, 15m, 1h, 1d
    timestamp = Column(DateTime, nullable=False, index=True)
    open = Column(Float, nullable=False)
    high = Column(Float, nullable=False)
    low = Column(Float, nullable=False)
    close = Column(Float, nullable=False)
    volume = Column(Integer, default=0)


class News(Base):
    """財經新聞"""
    __tablename__ = "news"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    content = Column(Text)
    source = Column(String(100))
    url = Column(String(500))
    symbols = Column(String(200))  # 相關股票代碼，逗號分隔
    published_at = Column(DateTime)
    created_at = Column(DateTime, default=datetime.utcnow)
