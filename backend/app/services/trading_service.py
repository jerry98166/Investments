"""
交易服務層
"""
from typing import List, Dict
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from loguru import logger

from app.models.models import Order, Portfolio, OrderStatus
from app.models.schemas import OrderCreate
from app.brokers.fubon import get_fubon_broker


class TradingService:
    """交易服務"""
    
    def __init__(self, db: AsyncSession):
        self.db = db
        self.broker = get_fubon_broker()
    
    async def place_order(self, user_id: int, order_data: OrderCreate) -> Order:
        """下單"""
        try:
            # 調用券商API下單
            broker_order = await self.broker.place_order(
                symbol=order_data.symbol,
                side=order_data.side.value,
                quantity=order_data.quantity,
                price=order_data.price,
                order_type=order_data.order_type.value
            )
            
            # 保存到數據庫
            order = Order(
                user_id=user_id,
                symbol=order_data.symbol,
                product_type=order_data.product_type,
                order_type=order_data.order_type,
                side=order_data.side,
                quantity=order_data.quantity,
                price=order_data.price,
                stop_price=order_data.stop_price,
                status=OrderStatus.SUBMITTED,
                order_id=broker_order.get("order_id")
            )
            
            self.db.add(order)
            await self.db.commit()
            await self.db.refresh(order)
            
            logger.info(f"訂單創建成功: {order.id}")
            return order
            
        except Exception as e:
            logger.error(f"下單失敗: {e}")
            raise
    
    async def cancel_order(self, user_id: int, order_id: int) -> bool:
        """取消訂單"""
        try:
            # 從數據庫獲取訂單
            result = await self.db.execute(
                select(Order).where(Order.id == order_id, Order.user_id == user_id)
            )
            order = result.scalar_one_or_none()
            
            if not order:
                return False
            
            # 調用券商API取消訂單
            success = await self.broker.cancel_order(order.order_id)
            
            if success:
                order.status = OrderStatus.CANCELLED
                await self.db.commit()
                logger.info(f"訂單已取消: {order_id}")
            
            return success
            
        except Exception as e:
            logger.error(f"取消訂單失敗: {e}")
            return False
    
    async def get_positions(self, user_id: int) -> List[Dict]:
        """獲取持倉"""
        try:
            # 從券商API獲取持倉
            positions = await self.broker.get_positions()
            return positions
        except Exception as e:
            logger.error(f"獲取持倉失敗: {e}")
            return []
    
    async def get_account_info(self, user_id: int) -> Dict:
        """獲取賬戶信息"""
        try:
            account_info = await self.broker.get_account_info()
            return account_info
        except Exception as e:
            logger.error(f"獲取賬戶信息失敗: {e}")
            return {}
    
    async def update_portfolio(self, user_id: int, symbol: str, quantity: int, price: float):
        """更新投資組合（成交後調用）"""
        try:
            # 查找現有持倉
            result = await self.db.execute(
                select(Portfolio).where(
                    Portfolio.user_id == user_id,
                    Portfolio.symbol == symbol
                )
            )
            portfolio = result.scalar_one_or_none()
            
            if portfolio:
                # 更新現有持倉
                old_cost = portfolio.avg_price * portfolio.quantity
                new_cost = price * quantity
                portfolio.quantity += quantity
                portfolio.avg_price = (old_cost + new_cost) / portfolio.quantity if portfolio.quantity > 0 else 0
                portfolio.cost_basis = portfolio.avg_price * portfolio.quantity
            else:
                # 創建新持倉
                portfolio = Portfolio(
                    user_id=user_id,
                    symbol=symbol,
                    quantity=quantity,
                    avg_price=price,
                    cost_basis=price * quantity
                )
                self.db.add(portfolio)
            
            await self.db.commit()
            logger.info(f"投資組合已更新: {symbol}")
            
        except Exception as e:
            logger.error(f"更新投資組合失敗: {e}")
            raise
