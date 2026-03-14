"""
策略服务层
"""
from typing import Dict
from sqlalchemy.ext.asyncio import AsyncSession
from loguru import logger
import numpy as np
import pandas as pd

from app.models.models import Strategy
from app.models.schemas import BacktestRequest, BacktestResult


class StrategyService:
    """策略服务"""
    
    def __init__(self, db: AsyncSession):
        self.db = db
    
    async def run_backtest(self, strategy: Strategy, backtest_data: BacktestRequest) -> BacktestResult:
        """运行策略回测"""
        try:
            logger.info(f"开始回测策略: {strategy.name}")
            
            # 这里应该实现完整的回测引擎
            # 1. 获取历史数据
            # 2. 执行策略代码
            # 3. 计算绩效指标
            
            # 模拟回测结果
            result = BacktestResult(
                total_return=15.5,
                annual_return=8.2,
                sharpe_ratio=1.35,
                max_drawdown=-6.8,
                win_rate=62.5,
                total_trades=45,
                equity_curve=[
                    {"date": "2024-01-01", "equity": 1000000},
                    {"date": "2024-02-01", "equity": 1050000},
                    {"date": "2024-03-01", "equity": 1155000},
                ]
            )
            
            # 保存回测结果
            strategy.backtest_result = str(result.dict())
            await self.db.commit()
            
            logger.info(f"回测完成: 总回报 {result.total_return}%")
            return result
            
        except Exception as e:
            logger.error(f"回测失败: {e}")
            raise
    
    def calculate_performance_metrics(self, equity_curve: pd.Series) -> Dict:
        """计算绩效指标"""
        returns = equity_curve.pct_change().dropna()
        
        # 总回报
        total_return = (equity_curve.iloc[-1] / equity_curve.iloc[0] - 1) * 100
        
        # 年化回报
        years = len(equity_curve) / 252  # 假设一年252个交易日
        annual_return = ((equity_curve.iloc[-1] / equity_curve.iloc[0]) ** (1/years) - 1) * 100
        
        # 夏普比率
        sharpe_ratio = (returns.mean() / returns.std()) * np.sqrt(252) if returns.std() > 0 else 0
        
        # 最大回撤
        cummax = equity_curve.cummax()
        drawdown = (equity_curve - cummax) / cummax
        max_drawdown = drawdown.min() * 100
        
        return {
            "total_return": round(total_return, 2),
            "annual_return": round(annual_return, 2),
            "sharpe_ratio": round(sharpe_ratio, 2),
            "max_drawdown": round(max_drawdown, 2)
        }
