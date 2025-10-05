# ⚡ Quick Start Guide

## 🎯 Get Running in 3 Minutes

### Step 1: Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### Step 2: Start Development Servers

#### Option A: Using the Batch Script (Windows)
```bash
# From the root directory
start-dev.bat
```

#### Option B: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 3: Open Browser
Navigate to: **http://localhost:3000**

---

## 🧪 Test the Features

### 1. Binary to Decimal Converter
- Go to "Convert" page
- Enter: `1010`
- Click "Convert"
- Result: `10`

### 2. Binary Addition
- Go to "Calculate" page
- Select "Addition"
- Enter: `1010` and `0110`
- Click "Calculate"
- Result: `10000` (16 in decimal)

### 3. Binary Subtraction
- Go to "Calculate" page
- Select "Subtraction"
- Enter: `1010` and `0110`
- Click "Calculate"
- Result: `0100` (4 in decimal)

---

## 📡 API Testing (Optional)

### Using curl:

**Health Check:**
```bash
curl http://localhost:5000/api/health
```

**Binary to Decimal:**
```bash
curl -X POST http://localhost:5000/api/convert/binary-to-decimal \
  -H "Content-Type: application/json" \
  -d "{\"binary\":\"1010\"}"
```

**Binary Addition:**
```bash
curl -X POST http://localhost:5000/api/calculate/addition \
  -H "Content-Type: application/json" \
  -d "{\"binary1\":\"1010\",\"binary2\":\"0110\"}"
```

---

## 🐛 Common Issues

### Port Already in Use
**Error:** `Port 5000 is already in use`

**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in backend/server.js
```

### Module Not Found
**Error:** `Cannot find module 'express'`

**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Frontend Build Errors
**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

---

## 🎨 Project Structure at a Glance

```
aio/
├── backend/           # Express API server
│   ├── server.js      # Main entry point
│   └── routes/        # API endpoints
├── frontend/          # React + Vite app
│   └── src/
│       ├── pages/     # Route pages
│       └── components/ # Reusable components
└── README.md          # Full documentation
```

---

## 🚀 Next Steps

1. ✅ **Test Locally** - Make sure everything works
2. 📝 **Read README.md** - Full feature documentation
3. 🐧 **Read DEPLOYMENT.md** - Ubuntu deployment guide
4. 🔧 **Customize** - Modify colors, add features
5. 📦 **Deploy** - Push to your Ubuntu server

---

## 💡 Pro Tips

- Use **Postman** or **Thunder Client** (VS Code extension) to test API endpoints
- Open **DevTools** (F12) to see network requests
- Check **backend terminal** for API logs
- Frontend has **hot reload** - changes appear instantly
- Backend requires **restart** after code changes (or use `npm run dev` with nodemon)

---

**Happy Coding! 🎉**
