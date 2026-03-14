# 開發指南

## 環境準備

### 必要軟件
- Python 3.10+
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Git

### 推薦工具
- Visual Studio Code
- Postman (API測試)
- pgAdmin (數據庫管理)
- Redis Desktop Manager

## 項目設置

### 1. 克隆項目
```bash
cd /Users/gaomenglin/Desktop/Investments
```

### 2. 後端設置

```bash
cd backend

# 創建虛擬環境
python3 -m venv venv
source venv/bin/activate  # macOS/Linux
# venv\Scripts\activate  # Windows

# 安裝依賴
pip install -r requirements.txt

# 配置環境變量
cp ../config/.env.example ../config/.env
# 編輯 .env 文件，填入必要配置
```

### 3. 前端設置

```bash
cd frontend

# 安裝依賴
npm install

# 或使用 yarn
yarn install
```

### 4. 數據庫設置

```bash
# 創建數據庫
createdb investment_db

# 運行遷移
cd backend
alembic upgrade head
```

## 開發運行

### 啓動後端
```bash
cd backend
source venv/bin/activate
python main.py
```

訪問：
- API: http://localhost:8000
- API文檔: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### 啓動前端
```bash
cd frontend
npm run dev
```

訪問：http://localhost:3000

### 啓動完整服務（Docker）
```bash
docker-compose up -d
```

## 代碼規範

### Python (後端)

使用Black格式化：
```bash
black backend/
```

使用flake8檢查：
```bash
flake8 backend/
```

類型檢查：
```bash
mypy backend/
```

### TypeScript (前端)

格式化：
```bash
npm run lint
```

## 項目結構

### 後端架構
```
backend/
├── app/
│   ├── api/          # API路由
│   ├── core/         # 核心配置
│   ├── models/       # 數據模型
│   ├── services/     # 業務邏輯
│   ├── brokers/      # 券商接口
│   └── strategies/   # 交易策略
├── tests/            # 測試
└── main.py          # 入口
```

### 前端架構
```
frontend/
├── src/
│   ├── components/   # 組件
│   ├── pages/        # 頁面
│   ├── stores/       # 狀態管理
│   ├── services/     # API服務
│   └── utils/        # 工具函數
└── public/          # 靜態資源
```

## 添加新功能

### 1. 添加新的API端點

#### 後端 (backend/app/api/example.py)
```python
from fastapi import APIRouter, Depends
from app.api.auth import get_current_user

router = APIRouter()

@router.get("/example")
async def get_example(current_user = Depends(get_current_user)):
    return {"message": "Example"}
```

#### 註冊路由 (backend/main.py)
```python
from app.api import example

app.include_router(example.router, prefix="/api/example", tags=["示例"])
```

### 2. 添加新的數據模型

#### 數據庫模型 (backend/app/models/models.py)
```python
class Example(Base):
    __tablename__ = "examples"
    
    id = Column(Integer, primary_key=True)
    name = Column(String(100))
```

#### Pydantic模型 (backend/app/models/schemas.py)
```python
class ExampleCreate(BaseModel):
    name: str

class ExampleResponse(BaseModel):
    id: int
    name: str
    
    class Config:
        from_attributes = True
```

### 3. 添加新的前端頁面

#### 創建頁面組件 (frontend/src/pages/Example.tsx)
```tsx
import { Card } from 'antd'

export default function Example() {
  return (
    <Card title="示例頁面">
      <p>內容</p>
    </Card>
  )
}
```

#### 添加路由 (frontend/src/App.tsx)
```tsx
<Route path="/example" element={<Example />} />
```

## 測試

### 後端測試
```bash
cd backend
pytest
pytest --cov=app tests/  # 帶覆蓋率
```

### 前端測試
```bash
cd frontend
npm test
```

## 調試

### 後端調試
VS Code配置 (.vscode/launch.json):
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Python: FastAPI",
      "type": "python",
      "request": "launch",
      "module": "uvicorn",
      "args": ["main:app", "--reload"],
      "cwd": "${workspaceFolder}/backend"
    }
  ]
}
```

### 前端調試
使用瀏覽器DevTools或VS Code調試器

## 數據庫遷移

### 創建遷移
```bash
cd backend
alembic revision --autogenerate -m "描述"
```

### 應用遷移
```bash
alembic upgrade head
```

### 回滾遷移
```bash
alembic downgrade -1
```

## 常見問題

### 1. 數據庫連接失敗
- 檢查PostgreSQL是否運行
- 檢查DATABASE_URL配置
- 檢查防火牆設置

### 2. 富邦API連接失敗
- 檢查API密鑰是否正確
- 檢查網絡連接
- 檢查API環境設置 (sandbox/production)

### 3. 前端無法連接後端
- 檢查後端是否運行
- 檢查CORS設置
- 檢查代理配置

## 性能優化

### 後端優化
- 使用Redis緩存
- 數據庫索引優化
- 異步處理耗時操作
- 使用連接池

### 前端優化
- 代碼分割
- 懶加載
- 虛擬滾動
- 圖片優化

## 安全建議

- ✅ 不要提交 .env 文件
- ✅ 定期更新依賴
- ✅ 使用HTTPS
- ✅ 驗證用戶輸入
- ✅ 實施訪問控制
- ✅ 日誌敏感信息脫敏

## 貢獻指南

1. Fork項目
2. 創建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啓Pull Request

## 獲取幫助

- 查看文檔: `/docs`
- 提交Issue
- 聯繫開發者
