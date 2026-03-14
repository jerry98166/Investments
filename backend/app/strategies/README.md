# 投資交易策略示例

這個目錄包含交易策略示例代碼。

## 策略結構

```python
from app.strategies.base import BaseStrategy

class MyStrategy(BaseStrategy):
    def __init__(self, params):
        super().__init__(params)
        self.fast_period = params.get('fast_period', 5)
        self.slow_period = params.get('slow_period', 20)
    
    def on_bar(self, bar):
        """每根K線調用"""
        # 實現策略邏輯
        pass
    
    def on_tick(self, tick):
        """每個Tick調用"""
        pass
```

## 示例策略

1. **均線交叉策略** - moving_average.py
2. **RSI策略** - rsi.py
3. **布林帶策略** - bollinger_bands.py
4. **網格交易策略** - grid_trading.py

## 使用方法

1. 在前端創建策略
2. 編寫策略代碼
3. 回測驗證
4. 啓動實盤運行
