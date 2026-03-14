"""
投資組合服務層
"""
from typing import Dict, List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from loguru import logger

from app.models.models import Portfolio


class PortfolioService:
    """投資組合服務"""
    
    def __init__(self, db: AsyncSession):
        self.db = db
    
    async def get_portfolio_summary(self, user_id: int) -> Dict:
        """獲取投資組合摘要"""
        try:
            result = await self.db.execute(
                select(Portfolio).where(Portfolio.user_id == user_id)
            )
            positions = result.scalars().all()
            
            total_value = sum(pos.market_value for pos in positions)
            total_cost = sum(pos.cost_basis for pos in positions)
            total_pnl = sum(pos.unrealized_pnl for pos in positions)
            pnl_percentage = (total_pnl / total_cost * 100) if total_cost > 0 else 0
            
            return {
                "total_value": total_value,
                "total_cost": total_cost,
                "total_pnl": total_pnl,
                "pnl_percentage": round(pnl_percentage, 2),
                "positions": [
                    {
                        "id": pos.id,
                        "symbol": pos.symbol,
                        "product_type": pos.product_type,
                        "quantity": pos.quantity,
                        "avg_price": pos.avg_price,
                        "current_price": pos.current_price,
                        "market_value": pos.market_value,
                        "cost_basis": pos.cost_basis,
                        "unrealized_pnl": pos.unrealized_pnl,
                        "realized_pnl": pos.realized_pnl,
                        "pnl_percentage": round((pos.unrealized_pnl / pos.cost_basis * 100), 2) if pos.cost_basis > 0 else 0
                    }
                    for pos in positions
                ]
            }
        except Exception as e:
            logger.error(f"獲取投資組合摘要失敗: {e}")
            return {}
    
    async def get_performance(self, user_id: int, period: str = "1m") -> Dict:
        """獲取投資績效"""
        try:
            # 這裏應該實現績效計算邏輯
            # 根據period參數計算不同時間段的績效
            performance = {
                "period": period,
                "return": 8.5,
                "sharpe_ratio": 1.2,
                "max_drawdown": -5.3,
                "win_rate": 65.0,
                "equity_curve": []
            }
            return performance
        except Exception as e:
            logger.error(f"獲取投資績效失敗: {e}")
            return {}
    
    async def get_asset_allocation(self, user_id: int) -> Dict:
        """獲取資產配置"""
        try:
            result = await self.db.execute(
                select(Portfolio).where(Portfolio.user_id == user_id)
            )
            positions = result.scalars().all()
            
            # 按產品類型分組
            allocation = {}
            for pos in positions:
                product_type = pos.product_type.value
                if product_type not in allocation:
                    allocation[product_type] = 0
                allocation[product_type] += pos.market_value
            
            total = sum(allocation.values())
            
            return {
                "allocation": {
                    key: {
                        "value": value,
                        "percentage": round((value / total * 100), 2) if total > 0 else 0
                    }
                    for key, value in allocation.items()
                },
                "total": total
            }
        except Exception as e:
            logger.error(f"獲取資產配置失敗: {e}")
            return {}
    
    async def calculate_risk_metrics(self, user_id: int) -> Dict:
        """計算風險指標"""
        try:
            # 這裏應該實現風險指標計算
            # 包括VaR、Beta、波動率等
            risk_metrics = {
                "var_95": 50000,  # 95%置信度的VaR
                "volatility": 15.5,  # 年化波動率（%）
                "beta": 1.1,  # 市場beta值
                "max_drawdown": -8.5  # 最大回撤（%）
            }
            return risk_metrics
        except Exception as e:
            logger.error(f"計算風險指標失敗: {e}")
            return {}
