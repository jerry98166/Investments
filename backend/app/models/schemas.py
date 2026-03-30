"""
Pydantic Schemas - 數據驗證模型
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, EmailStr, Field
from app.models.models import OrderType, OrderSide, OrderStatus, ProductType


# ==================== 用戶相關 ====================
class UserBase(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    full_name: Optional[str] = None


class UserCreate(UserBase):
    password: str = Field(..., min_length=6)


class UserLogin(BaseModel):
    username: str
    password: str


class UserResponse(UserBase):
    id: int
    is_active: bool
    is_admin: bool
    created_at: datetime
    
    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


# ==================== 交易相關 ====================
class OrderCreate(BaseModel):
    symbol: str = Field(..., description="股票或期貨代碼")
    product_type: ProductType
    order_type: OrderType
    side: OrderSide
    quantity: int = Field(..., gt=0)
    price: Optional[float] = Field(None, gt=0)
    stop_price: Optional[float] = Field(None, gt=0)


class OrderResponse(BaseModel):
    id: int
    symbol: str
    product_type: ProductType
    order_type: OrderType
    side: OrderSide
    quantity: int
    price: Optional[float]
    filled_quantity: int
    avg_filled_price: Optional[float]
    status: OrderStatus
    order_id: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True


class OrderCancel(BaseModel):
    order_id: int


# ==================== 持倉相關 ====================
class PortfolioResponse(BaseModel):
    id: int
    symbol: str
    product_type: ProductType
    quantity: int
    avg_price: float
    current_price: float
    market_value: float
    cost_basis: float
    unrealized_pnl: float
    realized_pnl: float
    pnl_percentage: float = Field(default=0.0)
    
    class Config:
        from_attributes = True


class PortfolioSummary(BaseModel):
    total_value: float
    total_cost: float
    total_pnl: float
    pnl_percentage: float
    positions: List[PortfolioResponse]


# ==================== 行情相關 ====================
class Quote(BaseModel):
    symbol: str
    name: str
    price: float
    change: float
    change_percent: float
    volume: int
    high: float
    low: float
    open: float
    prev_close: float
    timestamp: datetime


class Kline(BaseModel):
    timestamp: datetime
    open: float
    high: float
    low: float
    close: float
    volume: int


class MarketDataRequest(BaseModel):
    symbol: str
    timeframe: str = Field(default="1d", description="K線週期: 1m, 5m, 15m, 1h, 1d")
    start_date: Optional[str] = None
    end_date: Optional[str] = None


# ==================== 策略相關 ====================
class StrategyCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = None
    code: str
    parameters: Optional[dict] = None


class StrategyResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    is_active: bool
    backtest_result: Optional[dict]
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class BacktestRequest(BaseModel):
    strategy_id: int
    symbol: str
    start_date: str
    end_date: str
    initial_capital: float = 1000000


class BacktestResult(BaseModel):
    total_return: float
    annual_return: float
    sharpe_ratio: float
    max_drawdown: float
    win_rate: float
    total_trades: int
    equity_curve: List[dict]


# ==================== 警報相關 ====================
class AlertCreate(BaseModel):
    symbol: str
    condition: str = Field(..., pattern="^(>|<|>=|<=|==)$")
    target_price: float = Field(..., gt=0)
    message: Optional[str] = None


class AlertResponse(BaseModel):
    id: int
    symbol: str
    condition: str
    target_price: float
    message: Optional[str]
    is_active: bool
    is_triggered: bool
    triggered_at: Optional[datetime]
    created_at: datetime
    
    class Config:
        from_attributes = True


# ==================== 新聞相關 ====================
class NewsResponse(BaseModel):
    id: int
    title: str
    content: Optional[str]
    source: Optional[str]
    url: Optional[str]
    symbols: Optional[str]
    published_at: Optional[datetime]
    
    class Config:
        from_attributes = True
