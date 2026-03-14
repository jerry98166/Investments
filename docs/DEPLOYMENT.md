# 部署指南

## 生產環境部署

### 方式一：Docker部署（推薦）

#### 1. 準備工作
```bash
# 克隆項目
cd /Users/gaomenglin/Desktop/Investments

# 配置環境變量
cp config/.env.example config/.env
# 編輯 config/.env，填入生產環境配置
```

#### 2. 構建和啓動
```bash
# 構建鏡像
docker-compose build

# 啓動服務
docker-compose up -d

# 查看日誌
docker-compose logs -f
```

#### 3. 初始化數據庫
```bash
docker-compose exec backend python -c "from app.core.database import init_db; import asyncio; asyncio.run(init_db())"
```

#### 4. 訪問服務
- 前端: http://your-domain.com
- API: http://your-domain.com/api
- API文檔: http://your-domain.com/docs

### 方式二：傳統部署

#### 1. 服務器要求
- OS: Ubuntu 20.04+ / CentOS 8+
- RAM: 4GB+
- Storage: 50GB+
- Python 3.10+
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Nginx

#### 2. 安裝依賴

```bash
# 更新系統
sudo apt update && sudo apt upgrade -y

# 安裝Python
sudo apt install python3.10 python3.10-venv python3-pip -y

# 安裝Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs -y

# 安裝PostgreSQL
sudo apt install postgresql postgresql-contrib -y

# 安裝Redis
sudo apt install redis-server -y

# 安裝Nginx
sudo apt install nginx -y
```

#### 3. 配置數據庫

```bash
# 創建數據庫用戶和數據庫
sudo -u postgres psql
CREATE USER investment_user WITH PASSWORD 'your_password';
CREATE DATABASE investment_db OWNER investment_user;
GRANT ALL PRIVILEGES ON DATABASE investment_db TO investment_user;
\q
```

#### 4. 部署後端

```bash
# 創建項目目錄
sudo mkdir -p /opt/investment-platform
sudo chown $USER:$USER /opt/investment-platform
cd /opt/investment-platform

# 上傳代碼
# 使用git或scp上傳代碼到服務器

# 安裝後端依賴
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# 配置環境變量
cp ../config/.env.example ../config/.env
nano ../config/.env  # 編輯配置

# 初始化數據庫
python -c "from app.core.database import init_db; import asyncio; asyncio.run(init_db())"
```

#### 5. 配置Systemd服務

創建服務文件 `/etc/systemd/system/investment-backend.service`:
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

啓動服務：
```bash
sudo systemctl daemon-reload
sudo systemctl enable investment-backend
sudo systemctl start investment-backend
sudo systemctl status investment-backend
```

#### 6. 部署前端

```bash
cd /opt/investment-platform/frontend

# 安裝依賴
npm install

# 構建生產版本
npm run build

# 前端文件會在 dist/ 目錄
```

#### 7. 配置Nginx

創建配置文件 `/etc/nginx/sites-available/investment-platform`:
```nginx
upstream backend {
    server 127.0.0.1:8000;
}

server {
    listen 80;
    server_name your-domain.com;

    # 前端靜態文件
    root /opt/investment-platform/frontend/dist;
    index index.html;

    # Gzip壓縮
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

啓用站點：
```bash
sudo ln -s /etc/nginx/sites-available/investment-platform /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 8. 配置SSL證書（推薦）

使用Let's Encrypt免費證書：
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
```

### 方式三：雲服務部署

#### AWS部署

1. **使用EC2**
   - 選擇Ubuntu 20.04 AMI
   - 至少t3.medium實例
   - 配置安全組（開放80, 443, 8000端口）
   - 按傳統部署方式部署

2. **使用RDS**
   - 創建PostgreSQL數據庫實例
   - 更新DATABASE_URL配置

3. **使用ElastiCache**
   - 創建Redis集羣
   - 更新REDIS_URL配置

4. **使用S3**
   - 存儲靜態資源和備份

#### Azure部署

1. 使用Azure App Service
2. 使用Azure Database for PostgreSQL
3. 使用Azure Cache for Redis

#### Google Cloud Platform

1. 使用Compute Engine
2. 使用Cloud SQL
3. 使用Memorystore

## 監控和維護

### 日誌管理

```bash
# 查看後端日誌
journalctl -u investment-backend -f

# 查看Nginx日誌
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### 備份

#### 數據庫備份
```bash
# 創建備份腳本 /opt/backup.sh
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/opt/backups"
mkdir -p $BACKUP_DIR

# 備份數據庫
pg_dump -U investment_user investment_db > $BACKUP_DIR/db_$DATE.sql

# 壓縮
gzip $BACKUP_DIR/db_$DATE.sql

# 刪除30天前的備份
find $BACKUP_DIR -name "*.gz" -mtime +30 -delete
```

設置定時任務：
```bash
crontab -e
# 每天凌晨2點執行備份
0 2 * * * /opt/backup.sh
```

### 監控

使用Prometheus + Grafana：
```bash
# 安裝Prometheus
# 安裝Grafana
# 配置監控指標
```

### 性能優化

1. **數據庫優化**
```sql
-- 添加索引
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_symbol ON orders(symbol);
CREATE INDEX idx_portfolio_user_id ON portfolios(user_id);
```

2. **Redis緩存**
   - 緩存行情數據
   - 緩存用戶會話
   - 緩存熱門查詢

3. **CDN加速**
   - 使用CloudFlare或其他CDN
   - 加速靜態資源加載

### 安全加固

1. **防火牆配置**
```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

2. **fail2ban保護**
```bash
sudo apt install fail2ban -y
sudo systemctl enable fail2ban
```

3. **定期更新**
```bash
sudo apt update && sudo apt upgrade -y
```

### 故障排查

#### 後端無法啓動
```bash
# 查看日誌
journalctl -u investment-backend -n 100

# 檢查配置
cd /opt/investment-platform/backend
source venv/bin/activate
python -c "from app.core.config import settings; print(settings)"
```

#### 數據庫連接失敗
```bash
# 測試連接
psql -h localhost -U investment_user -d investment_db

# 檢查PostgreSQL狀態
sudo systemctl status postgresql
```

#### 內存不足
```bash
# 查看內存使用
free -h
# 添加交換空間
sudo fallocate -l 4G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

## 更新部署

```bash
# 停止服務
sudo systemctl stop investment-backend

# 拉取最新代碼
cd /opt/investment-platform
git pull

# 更新後端
cd backend
source venv/bin/activate
pip install -r requirements.txt

# 更新前端
cd ../frontend
npm install
npm run build

# 重啓服務
sudo systemctl start investment-backend
sudo systemctl reload nginx
```

## 回滾

```bash
# 回滾到上一個版本
git checkout <previous-commit>

# 重新部署
# 按更新步驟操作
```
