# 🚀 Deployment Guide

## Quick Deployment Checklist

### ✅ Pre-Deployment (Local Testing)
- [ ] Test all features locally
- [ ] Run `npm run build` in frontend (verify no errors)
- [ ] Test backend endpoints with Postman/curl
- [ ] Commit and push to GitHub

### ✅ Ubuntu Server Setup
- [ ] Update system: `sudo apt update && sudo apt upgrade -y`
- [ ] Install Node.js v18+
- [ ] Install PM2: `sudo npm install -g pm2`
- [ ] Install Nginx: `sudo apt install nginx`
- [ ] Configure firewall: `sudo ufw allow 'Nginx Full'`

### ✅ Project Deployment
- [ ] Clone repository to `/var/www/`
- [ ] Install backend dependencies: `cd backend && npm install`
- [ ] Install frontend dependencies: `cd frontend && npm install`
- [ ] Build frontend: `npm run build`
- [ ] Start backend with PM2: `pm2 start server.js --name binary-api`
- [ ] Configure Nginx reverse proxy
- [ ] Test application

---

## Detailed Steps

### 1. GitHub Setup
```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Binary Converter MVP"

# Create GitHub repo and push
git remote add origin https://github.com/yourusername/binary-converter.git
git branch -M main
git push -u origin main
```

### 2. Ubuntu Server Initial Setup
```bash
# Connect to server
ssh user@your-server-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18 LTS
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version  # Should show v18.x.x
npm --version

# Install global packages
sudo npm install -g pm2

# Install Nginx
sudo apt install -y nginx

# Install Git
sudo apt install -y git
```

### 3. Clone and Setup Project
```bash
# Navigate to web directory
cd /var/www

# Clone repository
sudo git clone https://github.com/yourusername/binary-converter.git
cd binary-converter

# Set ownership
sudo chown -R $USER:$USER /var/www/binary-converter

# Backend setup
cd backend
npm install

# Frontend setup
cd ../frontend
npm install
npm run build
```

### 4. Start Backend with PM2
```bash
cd /var/www/binary-converter/backend

# Start application
pm2 start server.js --name binary-converter-api

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Follow the command it outputs (usually requires sudo)

# Check status
pm2 status
pm2 logs binary-converter-api
```

### 5. Configure Nginx

#### Create Nginx Configuration
```bash
sudo nano /etc/nginx/sites-available/binary-converter
```

#### Add Configuration (without SSL)
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;  # Replace with your domain or IP

    # Frontend static files
    location / {
        root /var/www/binary-converter/frontend/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # Backend API proxy
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Enable Site
```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/binary-converter /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx

# Enable Nginx to start on boot
sudo systemctl enable nginx
```

### 6. Configure Firewall
```bash
# Allow Nginx
sudo ufw allow 'Nginx Full'

# Allow SSH (if not already allowed)
sudo ufw allow OpenSSH

# Enable firewall
sudo ufw enable

# Check status
sudo ufw status
```

### 7. Test Deployment
```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Check Nginx is serving frontend
curl http://localhost

# Access from browser
# http://your-server-ip or http://your-domain.com
```

---

## Optional: SSL with Let's Encrypt

### Install Certbot
```bash
sudo apt install certbot python3-certbot-nginx
```

### Obtain SSL Certificate
```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

### Auto-renewal Test
```bash
sudo certbot renew --dry-run
```

---

## Updating the Application

### Pull Latest Changes
```bash
cd /var/www/binary-converter
git pull origin main

# Update backend
cd backend
npm install
pm2 restart binary-converter-api

# Update frontend
cd ../frontend
npm install
npm run build
```

---

## Monitoring & Maintenance

### PM2 Commands
```bash
pm2 list                    # List all processes
pm2 logs binary-converter-api  # View logs
pm2 restart binary-converter-api  # Restart app
pm2 stop binary-converter-api     # Stop app
pm2 delete binary-converter-api   # Remove from PM2
pm2 monit                   # Monitor resources
```

### Nginx Commands
```bash
sudo systemctl status nginx    # Check status
sudo systemctl restart nginx   # Restart
sudo nginx -t                  # Test configuration
sudo tail -f /var/log/nginx/access.log  # View access logs
sudo tail -f /var/log/nginx/error.log   # View error logs
```

### System Resources
```bash
htop              # Interactive process viewer
df -h             # Disk usage
free -h           # Memory usage
netstat -tulpn    # Check ports
```

---

## Troubleshooting

### Backend Not Starting
```bash
# Check PM2 logs
pm2 logs binary-converter-api

# Check if port 5000 is in use
sudo lsof -i :5000

# Restart PM2
pm2 restart binary-converter-api
```

### Nginx 502 Bad Gateway
```bash
# Check if backend is running
pm2 status

# Check Nginx error logs
sudo tail -f /var/log/nginx/error.log

# Verify backend is accessible
curl http://localhost:5000/api/health
```

### Frontend Not Loading
```bash
# Check if build exists
ls -la /var/www/binary-converter/frontend/dist

# Rebuild frontend
cd /var/www/binary-converter/frontend
npm run build

# Check Nginx configuration
sudo nginx -t
```

### Permission Issues
```bash
# Fix ownership
sudo chown -R $USER:$USER /var/www/binary-converter

# Fix permissions
chmod -R 755 /var/www/binary-converter
```

---

## Performance Optimization

### Enable Gzip in Nginx
Add to nginx configuration:
```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/javascript application/json;
```

### PM2 Cluster Mode
```bash
pm2 start server.js --name binary-api -i max
```

---

## Security Best Practices

1. **Keep System Updated**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. **Use Environment Variables**
   - Never commit `.env` files
   - Use `.env.example` as template

3. **Configure Firewall**
   - Only allow necessary ports
   - Use `ufw` or `iptables`

4. **Regular Backups**
   ```bash
   # Backup project
   tar -czf binary-converter-backup.tar.gz /var/www/binary-converter
   ```

5. **Monitor Logs**
   ```bash
   pm2 logs
   sudo tail -f /var/log/nginx/error.log
   ```

---

**Happy Deploying! 🚀**
