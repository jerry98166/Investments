# 部署指南

## 生产环境部署

### 方式一：Docker部署（推荐）

#### 1. 准备工作
```bash
# 克隆项目
cd /Users/gaomenglin/Desktop/Investments

# 配置环境变量
cp config/.env.example config/.env
# 编辑 config/.env，填入生产环境配置
```

#### 2. 构建和启动
```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f
```

#### 3. 初始化数据库
```bash
docker-compose exec backend python -c "from app.core.database import init_db; import asyncio; asyncio.run(init_db())"
```

#### 4. 访问服务
- 前端: http://your-domain.com
- API: http://your-domain.com/api
- API文档: http://your-domain.com/docs

### 方式二：传统部署

#### 1. 服务器要求
- OS: Ubuntu 20.04+ / CentOS 8+
- RAM: 4GB+
- Storage: 50GB+
- Python 3.10+
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Nginx

#### 2. 安装依赖

```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装Python
sudo apt install python3.10 python3.10-venv python3-pip -y

# 安装Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs -y

# 安装PostgreSQL
sudo apt install postgresql postgresql-contrib -y

# 安装Redis
sudo apt install redis-server -y

# 安装Nginx
sudo apt install nginx -y
```

#### 3. 配置数据库

```bash
# 创建数据库用户和数据库
sudo -u postgres psql
CREATE USER investment_user WITH PASSWORD 'your_password';
CREATE DATABASE investment_db OWNER investment_user;
GRANT ALL PRIVILEGES ON DATABASE investment_db TO investment_user;
\q
```

#### 4. 部署后端

```bash
# 创建项目目录
sudo mkdir -p /opt/investment-platform
sudo chown $USER:$USER /opt/investment-platform
cd /opt/investment-platform

# 上传代码
# 使用git或scp上传代码到服务器

# 安装后端依赖
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# 配置环境变量
cp ../config/.env.example ../config/.env
nano ../config/.env  # 编辑配置

# 初始化数据库
python -c "from app.core.database import init_db; import asyncio; asyncio.run(init_db())"
```

#### 5. 配置Systemd服务

创建服务文件 `/etc/systemd/system/investment-backend.service`:
```ini
[Unit]
Description=Investment Platform Backend
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/opt/investment-platform/backend
Environment="PATH=/opt/investment-platform/backend/venv/bin"
ExecStart=/opt/investment-platform/backend/venv/bin/python main.py
Restart=always

[Install]
WantedBy=multi-user.target
```

启动服务：
```bash
sudo systemctl daemon-reload
sudo systemctl enable investment-backend
sudo systemctl start investment-backend
sudo systemctl status investment-backend
```

#### 6. 部署前端

```bash
cd /opt/investment-platform/frontend

# 安装依赖
npm install

# 构建生产版本
npm run build

# 前端文件会在 dist/ 目录
```

#### 7. 配置Nginx

创建配置文件 `/etc/nginx/sites-available/investment-platform`:
```nginx
upstream backend {
    server 127.0.0.1:8000;
}

server {
    listen 80;
    server_name your-domain.com;

    # 前端静态文件
    root /opt/investment-platform/frontend/dist;
    index index.html;

    # Gzip压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # 前端路由
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API代理
    location /api {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # WebSocket代理
    location /ws {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

启用站点：
```bash
sudo ln -s /etc/nginx/sites-available/investment-platform /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 8. 配置SSL证书（推荐）

使用Let's Encrypt免费证书：
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
```

### 方式三：云服务部署

#### AWS部署

1. **使用EC2**
   - 选择Ubuntu 20.04 AMI
   - 至少t3.medium实例
   - 配置安全组（开放80, 443, 8000端口）
   - 按传统部署方式部署

2. **使用RDS**
   - 创建PostgreSQL数据库实例
   - 更新DATABASE_URL配置

3. **使用ElastiCache**
   - 创建Redis集群
   - 更新REDIS_URL配置

4. **使用S3**
   - 存储静态资源和备份

#### Azure部署

1. 使用Azure App Service
2. 使用Azure Database for PostgreSQL
3. 使用Azure Cache for Redis

#### Google Cloud Platform

1. 使用Compute Engine
2. 使用Cloud SQL
3. 使用Memorystore

## 监控和维护

### 日志管理

```bash
# 查看后端日志
journalctl -u investment-backend -f

# 查看Nginx日志
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### 备份

#### 数据库备份
```bash
# 创建备份脚本 /opt/backup.sh
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/opt/backups"
mkdir -p $BACKUP_DIR

# 备份数据库
pg_dump -U investment_user investment_db > $BACKUP_DIR/db_$DATE.sql

# 压缩
gzip $BACKUP_DIR/db_$DATE.sql

# 删除30天前的备份
find $BACKUP_DIR -name "*.gz" -mtime +30 -delete
```

设置定时任务：
```bash
crontab -e
# 每天凌晨2点执行备份
0 2 * * * /opt/backup.sh
```

### 监控

使用Prometheus + Grafana：
```bash
# 安装Prometheus
# 安装Grafana
# 配置监控指标
```

### 性能优化

1. **数据库优化**
```sql
-- 添加索引
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_symbol ON orders(symbol);
CREATE INDEX idx_portfolio_user_id ON portfolios(user_id);
```

2. **Redis缓存**
   - 缓存行情数据
   - 缓存用户会话
   - 缓存热门查询

3. **CDN加速**
   - 使用CloudFlare或其他CDN
   - 加速静态资源加载

### 安全加固

1. **防火墙配置**
```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

2. **fail2ban保护**
```bash
sudo apt install fail2ban -y
sudo systemctl enable fail2ban
```

3. **定期更新**
```bash
sudo apt update && sudo apt upgrade -y
```

### 故障排查

#### 后端无法启动
```bash
# 查看日志
journalctl -u investment-backend -n 100

# 检查配置
cd /opt/investment-platform/backend
source venv/bin/activate
python -c "from app.core.config import settings; print(settings)"
```

#### 数据库连接失败
```bash
# 测试连接
psql -h localhost -U investment_user -d investment_db

# 检查PostgreSQL状态
sudo systemctl status postgresql
```

#### 内存不足
```bash
# 查看内存使用
free -h
# 添加交换空间
sudo fallocate -l 4G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

## 更新部署

```bash
# 停止服务
sudo systemctl stop investment-backend

# 拉取最新代码
cd /opt/investment-platform
git pull

# 更新后端
cd backend
source venv/bin/activate
pip install -r requirements.txt

# 更新前端
cd ../frontend
npm install
npm run build

# 重启服务
sudo systemctl start investment-backend
sudo systemctl reload nginx
```

## 回滚

```bash
# 回滚到上一个版本
git checkout <previous-commit>

# 重新部署
# 按更新步骤操作
```
