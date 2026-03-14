"""
策略服務層
"""
from typing import Dict
from sqlalchemy.ext.asyncio import AsyncSession
from loguru import logger
import numpy as np
import pandas as pd

from app.models.models import Strategy
from app.models.schemas import BacktestRequest, BacktestResult


class StrategyService:
    """策略服務"""
    
    def __init__(self, db: AsyncSession):
        self.db = db
    
    async def run_backtest(self, strategy: Strategy, backtest_data: BacktestRequest) -> BacktestResult:
        """運行策略回測"""
        try:
            logger.info(f"開始回測策略: {strategy.name}")
            
            # 這裏應該實現完整的回測引擎
            # 1. 獲取歷史數據
            # 2. 執行策略代碼
            # 3. 計算績效指標
            
            # 模擬回測結果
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
            
            # 保存回測結果
            strategy.backtest_result = str(result.dict())
            await self.db.commit()
            
            logger.info(f"回測完成: 總回報 {result.total_return}%")
            return result
            
        except Exception as e:
            logger.error(f"回測失敗: {e}")
            raise
    
    def calculate_performance_metrics(self, equity_curve: pd.Series) -> Dict:
        """計算績效指標"""
        returns = equity_curve.pct_change().dropna()
        
        # 總回報
        total_return = (equity_curve.iloc[-1] / equity_curve.iloc[0] - 1) * 100
        
        # 年化回報
        years = len(equity_curve) / 252  # 假設一年252個交易日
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
