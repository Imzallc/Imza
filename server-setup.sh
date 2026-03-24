#!/bin/bash
# Hostinger VPS Server Setup Script
# Run this on your Ubuntu 24.04 server after SSH login

echo "🚀 Starting Imza Application Server Setup..."

# Update system
echo "📦 Updating system packages..."
apt update && apt upgrade -y

# Install Node.js 20.x
echo "📦 Installing Node.js 20.x..."
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Verify Node.js installation
echo "✅ Node.js version:"
node --version
npm --version

# Install PM2
echo "📦 Installing PM2 process manager..."
npm install -g pm2

# Setup PM2 startup
pm2 startup systemd

# Install Nginx
echo "📦 Installing Nginx..."
apt install -y nginx

# Start and enable Nginx
systemctl start nginx
systemctl enable nginx

# Configure firewall
echo "🔒 Configuring firewall..."
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

# Create application directory
echo "📁 Creating application directory..."
mkdir -p /var/www/imza/backend
mkdir -p /var/www/imza/frontend

# Set permissions
chown -R www-data:www-data /var/www/imza

echo "✅ Server setup complete!"
echo ""
echo "Next steps:"
echo "1. Upload your files via SFTP to /var/www/imza"
echo "2. Install backend dependencies: cd /var/www/imza/backend && npm install"
echo "3. Start backend with PM2: pm2 start src/server.js --name imza-backend"
echo "4. Configure Nginx (see deployment guide)"
