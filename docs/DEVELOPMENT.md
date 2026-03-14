# 开发指南

## 环境准备

### 必要软件
- Python 3.10+
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Git

### 推荐工具
- Visual Studio Code
- Postman (API测试)
- pgAdmin (数据库管理)
- Redis Desktop Manager

## 项目设置

### 1. 克隆项目
```bash
cd /Users/gaomenglin/Desktop/Investments
```

### 2. 后端设置

```bash
cd backend

# 创建虚拟环境
python3 -m venv venv
source venv/bin/activate  # macOS/Linux
# venv\Scripts\activate  # Windows

# 安装依赖
pip install -r requirements.txt

# 配置环境变量
cp ../config/.env.example ../config/.env
# 编辑 .env 文件，填入必要配置
```

### 3. 前端设置

```bash
cd frontend

# 安装依赖
npm install

# 或使用 yarn
yarn install
```

### 4. 数据库设置

```bash
# 创建数据库
createdb investment_db

# 运行迁移
cd backend
alembic upgrade head
```

## 开发运行

### 启动后端
```bash
cd backend
source venv/bin/activate
python main.py
```

访问：
- API: http://localhost:8000
- API文档: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### 启动前端
```bash
cd frontend
npm run dev
```

访问：http://localhost:3000

### 启动完整服务（Docker）
```bash
docker-compose up -d
```

## 代码规范

### Python (后端)

使用Black格式化：
```bash
black backend/
```

使用flake8检查：
```bash
flake8 backend/
```

类型检查：
```bash
mypy backend/
```

### TypeScript (前端)

格式化：
```bash
npm run lint
```

## 项目结构

### 后端架构
```
backend/
├── app/
│   ├── api/          # API路由
│   ├── core/         # 核心配置
│   ├── models/       # 数据模型
│   ├── services/     # 业务逻辑
│   ├── brokers/      # 券商接口
│   └── strategies/   # 交易策略
├── tests/            # 测试
└── main.py          # 入口
```

### 前端架构
```
frontend/
├── src/
│   ├── components/   # 组件
│   ├── pages/        # 页面
│   ├── stores/       # 状态管理
│   ├── services/     # API服务
│   └── utils/        # 工具函数
└── public/          # 静态资源
```

## 添加新功能

### 1. 添加新的API端点

#### 后端 (backend/app/api/example.py)
```python
from fastapi import APIRouter, Depends
from app.api.auth import get_current_user

router = APIRouter()

@router.get("/example")
async def get_example(current_user = Depends(get_current_user)):
    return {"message": "Example"}
```

#### 注册路由 (backend/main.py)
```python
from app.api import example

app.include_router(example.router, prefix="/api/example", tags=["示例"])
```

### 2. 添加新的数据模型

#### 数据库模型 (backend/app/models/models.py)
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

### 3. 添加新的前端页面

#### 创建页面组件 (frontend/src/pages/Example.tsx)
```tsx
import { Card } from 'antd'

export default function Example() {
  return (
    <Card title="示例页面">
      <p>内容</p>
    </Card>
  )
}
```

#### 添加路由 (frontend/src/App.tsx)
```tsx
<Route path="/example" element={<Example />} />
```

## 测试

### 后端测试
```bash
cd backend
pytest
pytest --cov=app tests/  # 带覆盖率
```

### 前端测试
```bash
cd frontend
npm test
```

## 调试

### 后端调试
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

### 前端调试
使用浏览器DevTools或VS Code调试器

## 数据库迁移

### 创建迁移
```bash
cd backend
alembic revision --autogenerate -m "描述"
```

### 应用迁移
```bash
alembic upgrade head
```

### 回滚迁移
```bash
alembic downgrade -1
```

## 常见问题

### 1. 数据库连接失败
- 检查PostgreSQL是否运行
- 检查DATABASE_URL配置
- 检查防火墙设置

### 2. 富邦API连接失败
- 检查API密钥是否正确
- 检查网络连接
- 检查API环境设置 (sandbox/production)

### 3. 前端无法连接后端
- 检查后端是否运行
- 检查CORS设置
- 检查代理配置

## 性能优化

### 后端优化
- 使用Redis缓存
- 数据库索引优化
- 异步处理耗时操作
- 使用连接池

### 前端优化
- 代码分割
- 懒加载
- 虚拟滚动
- 图片优化

## 安全建议

- ✅ 不要提交 .env 文件
- ✅ 定期更新依赖
- ✅ 使用HTTPS
- ✅ 验证用户输入
- ✅ 实施访问控制
- ✅ 日志敏感信息脱敏

## 贡献指南

1. Fork项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 获取帮助

- 查看文档: `/docs`
- 提交Issue
- 联系开发者
