# ⚡ All-in-One Binary Converter - Web MVP

<div align="center">

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.2.0-61dafb.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

**A full-stack educational web application for binary number system conversions and arithmetic operations.**

Built with React (Vite) + Node.js (Express) | Neon-themed Terminal UI

[🚀 Quick Start](#-quick-start) • [📚 Documentation](#-documentation) • [🐧 Deployment](#-deployment-guide) • [🧪 Testing](#-testing)

</div>

---

## 🎯 Features

- ✅ **Binary to Decimal Converter** - Convert binary numbers to decimal format with validation
- ✅ **Binary Addition** - Add two binary numbers with step-by-step explanations
- ✅ **Binary Subtraction** - Subtract binary numbers (unsigned only) with detailed steps
- ✅ **Modern UI** - Dark theme with neon cyan accents and glow effects
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile devices
- ✅ **RESTful API** - Clean backend architecture with Express.js
- ✅ **Production Ready** - PM2 + Nginx deployment configuration included

## 🛠️ Tech Stack

### Frontend
- **React 18** with **Vite** for fast development
- **React Router** for navigation
- **Axios** for API calls
- **TailwindCSS** for styling
- Neon-themed terminal UI design

### Backend
- **Node.js** with **Express**
- **CORS** enabled for cross-origin requests
- RESTful API architecture
- Input validation and error handling
- Request logging middleware

## 📁 Project Structure

```
binary-converter-web/
├── backend/
│   ├── server.js              # Main Express server
│   ├── routes/
│   │   ├── convert.js         # Binary-to-Decimal conversion endpoint
│   │   └── calculate.js       # Addition & Subtraction endpoints
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx  # Home page with tool cards
│   │   │   ├── Convert.jsx    # Binary-to-Decimal converter page
│   │   │   └── Calculate.jsx  # Binary calculator page
│   │   ├── components/
│   │   │   ├── Layout.jsx     # Main layout with header/nav/footer
│   │   │   ├── Card.jsx       # Reusable card component
│   │   │   ├── Input.jsx      # Styled input component
│   │   │   ├── Button.jsx     # Neon-styled button
│   │   │   └── ResultBox.jsx  # Result display component
│   │   ├── App.jsx            # Main app with routing
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Global styles with Tailwind
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

**1. Clone the Repository**
```bash
git clone https://github.com/PruthvishGhedia/AIO-Binary-Converter-Calculator-Tool.git
cd AIO-Binary-Converter-Calculator-Tool
```

**2. Install Dependencies**
```bash
# Backend
cd backend
npm install

# Frontend (in new terminal)
cd frontend
npm install
```

**3. Start Development Servers**

**Windows:**
```bash
# From root directory
start-dev.bat
```

**Mac/Linux:**
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev
```

**4. Access Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/api/health

---

## 📚 Documentation

This project includes comprehensive documentation:

- **[START_HERE.md](START_HERE.md)** - Navigation hub and entry point
- **[QUICKSTART.md](QUICKSTART.md)** - Get running in 3 minutes
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Ubuntu server deployment guide
- **[PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)** - Architecture and specifications
- **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - Complete testing checklist
- **[STRUCTURE.txt](STRUCTURE.txt)** - Visual file structure
- **[CHANGELOG.md](CHANGELOG.md)** - Version history

> 💡 **New to this project?** Start with [START_HERE.md](START_HERE.md) for guided navigation!

---

## 🐧 Deployment Guide

For complete deployment instructions, see **[DEPLOYMENT.md](DEPLOYMENT.md)**

### Quick Deployment Overview

#### Step 1: Prepare Ubuntu Server
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js (v18 LTS)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Git
sudo apt install -y git

# Install PM2 (process manager)
sudo npm install -g pm2

# Install Nginx (optional, for reverse proxy)
sudo apt install -y nginx
```

### Step 2: Clone and Setup Project
```bash
# Clone repository
cd /var/www
sudo git clone <your-repo-url> binary-converter
cd binary-converter
sudo chown -R $USER:$USER /var/www/binary-converter

# Setup Backend
cd backend
npm install

# Setup and Build Frontend
cd ../frontend
npm install
npm run build
```

### Step 3: Start Backend with PM2
```bash
cd /var/www/binary-converter/backend
pm2 start server.js --name binary-converter-api
pm2 save
pm2 startup
```

### Step 4: Configure Nginx (Optional)

Create Nginx configuration:
```bash
sudo nano /etc/nginx/sites-available/binary-converter
```

Add this configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;  # Replace with your domain or IP

    # Serve frontend static files
    location / {
        root /var/www/binary-converter/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Proxy API requests to backend
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/binary-converter /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 5: Configure Firewall
```bash
sudo ufw allow 'Nginx Full'
sudo ufw allow 5000/tcp  # If accessing backend directly
sudo ufw enable
```

> 📖 **For detailed deployment steps, troubleshooting, and SSL setup:** See [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 📡 API Endpoints

### Health Check
```
GET /api/health
```

### Binary to Decimal Conversion
```
POST /api/convert/binary-to-decimal
Body: { "binary": "1010" }
Response: { "success": true, "input": "1010", "output": 10 }
```

### Binary Addition
```
POST /api/calculate/addition
Body: { "binary1": "1010", "binary2": "0110" }
Response: { "success": true, "result": "10000", "decimal": 16, "steps": "..." }
```

### Binary Subtraction
```
POST /api/calculate/subtraction
Body: { "binary1": "1010", "binary2": "0110" }
Response: { "success": true, "result": "0100", "decimal": 4, "steps": "..." }
```

## 🔧 Environment Variables

Create `.env` file in backend directory (optional):
```env
PORT=5000
NODE_ENV=production
```

---

## 🧪 Testing

### Manual Testing
```bash
# Test Binary to Decimal
curl -X POST http://localhost:5000/api/convert/binary-to-decimal \
  -H "Content-Type: application/json" \
  -d '{"binary":"1010"}'

# Test Addition
curl -X POST http://localhost:5000/api/calculate/addition \
  -H "Content-Type: application/json" \
  -d '{"binary1":"1010","binary2":"0110"}'
```

> 📋 **Complete testing checklist:** See [TESTING_GUIDE.md](TESTING_GUIDE.md)

---

## 📝 Useful Commands

### Backend
```bash
npm start          # Start server
npm run dev        # Start with nodemon (auto-reload)
```

### Frontend
```bash
npm run dev        # Development server
npm run build      # Production build
npm run preview    # Preview production build
```

### PM2 Management
```bash
pm2 list           # List all processes
pm2 logs           # View logs
pm2 restart all    # Restart all processes
pm2 stop all       # Stop all processes
pm2 delete all     # Delete all processes
```

## 🎨 Design Features

- **Dark Theme**: `#0a0a0a` background with `#1a1a1a` cards
- **Neon Cyan Accent**: `#00ffff` for primary elements
- **Neon Pink Hover**: `#ff00ff` for interactive states
- **Glow Effects**: CSS box-shadow for neon glow
- **Monospace Font**: Courier New for terminal aesthetic
- **Responsive Grid**: Mobile-first design with TailwindCSS

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000
# Kill the process
kill -9 <PID>
```

### CORS Issues
Ensure backend has CORS enabled (already configured in `server.js`)

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### PM2 Not Starting
```bash
# Check logs
pm2 logs binary-converter-api
# Restart
pm2 restart binary-converter-api
```

## 📚 Learning Resources

- [Binary Number System](https://en.wikipedia.org/wiki/Binary_number)
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [TailwindCSS Docs](https://tailwindcss.com)
- [PM2 Documentation](https://pm2.keymetrics.io)

---

## 🤝 Contributing

Contributions are welcome! This is a learning project, so feel free to:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built for learning full-stack development and deployment practice
- Inspired by educational tools for computer science students
- Perfect for portfolio projects and hands-on DevOps experience

---

## 📞 Support & Resources

- 📖 **Documentation:** [START_HERE.md](START_HERE.md)
- 🐛 **Issues:** [GitHub Issues](https://github.com/PruthvishGhedia/AIO-Binary-Converter-Calculator-Tool/issues)
- 💬 **Discussions:** [GitHub Discussions](https://github.com/PruthvishGhedia/AIO-Binary-Converter-Calculator-Tool/discussions)

---

<div align="center">

**Built with ⚡ for deployment practice and learning**

⭐ Star this repo if you found it helpful!

[Report Bug](https://github.com/PruthvishGhedia/AIO-Binary-Converter-Calculator-Tool/issues) • [Request Feature](https://github.com/PruthvishGhedia/AIO-Binary-Converter-Calculator-Tool/issues)

</div>
