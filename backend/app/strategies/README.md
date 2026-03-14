# 投资交易策略示例

这个目录包含交易策略示例代码。

## 策略结构

```python
from app.strategies.base import BaseStrategy

class MyStrategy(BaseStrategy):
    def __init__(self, params):
        super().__init__(params)
        self.fast_period = params.get('fast_period', 5)
        self.slow_period = params.get('slow_period', 20)
    
    def on_bar(self, bar):
        """每根K线调用"""
        # 实现策略逻辑
        pass
    
    def on_tick(self, tick):
        """每个Tick调用"""
        pass
```

## 示例策略

1. **均线交叉策略** - moving_average.py
2. **RSI策略** - rsi.py
3. **布林带策略** - bollinger_bands.py
4. **网格交易策略** - grid_trading.py

## 使用方法

1. 在前端创建策略
2. 编写策略代码
3. 回测验证
4. 启动实盘运行
