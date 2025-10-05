# 🧪 Testing Guide

## Pre-Testing Setup

### 1. Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### 2. Start Servers
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 3. Verify Servers Running
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

---

## 🎯 Frontend Testing Checklist

### Dashboard Page (/)
- [ ] Page loads without errors
- [ ] Header displays "⚡ Binary Converter ⚡"
- [ ] Navigation shows: Dashboard, Convert, Calculate
- [ ] Two feature cards display:
  - [ ] "Binary to Decimal" card with 🔢 icon
  - [ ] "Binary Calculator" card with 🧮 icon
- [ ] Cards have hover effects (glow, scale, color change)
- [ ] Info section displays project details
- [ ] Footer displays correctly

### Convert Page (/convert)
- [ ] Page title: "🔢 Binary to Decimal Converter"
- [ ] Input field displays with label "Binary Number"
- [ ] Placeholder text: "e.g., 1010, 11001, 101010"
- [ ] Two buttons: "🚀 Convert" and "🗑️ Clear"
- [ ] Examples section displays at bottom

#### Test Cases - Valid Input
- [ ] Enter `1010` → Click Convert → Result: `1010 (binary) = 10 (decimal)`
- [ ] Enter `1111` → Result: `1111 (binary) = 15 (decimal)`
- [ ] Enter `10000` → Result: `10000 (binary) = 16 (decimal)`
- [ ] Enter `11111111` → Result: `11111111 (binary) = 255 (decimal)`
- [ ] Enter `1` → Result: `1 (binary) = 1 (decimal)`
- [ ] Enter `0` → Result: `0 (binary) = 0 (decimal)`

#### Test Cases - Invalid Input
- [ ] Enter `123` → Error: "Invalid binary number..."
- [ ] Enter `abc` → Error: "Invalid binary number..."
- [ ] Enter `10a1` → Error: "Invalid binary number..."
- [ ] Empty input → Click Convert → Error: "Please enter a binary number"

#### UI Interactions
- [ ] Click "Clear" → Input clears, result disappears
- [ ] Result box displays with neon glow effect
- [ ] Error message displays in red with ⚠ icon

### Calculate Page (/calculate)
- [ ] Page title: "🧮 Binary Calculator"
- [ ] Operation selector displays: "➕ Addition" and "➖ Subtraction"
- [ ] Two input fields: "First Binary Number" and "Second Binary Number"
- [ ] Buttons: "🚀 Calculate" and "🗑️ Clear"
- [ ] Examples section displays

#### Addition Tests
- [ ] Select "Addition" (button highlights)
- [ ] Enter `1010` and `0110` → Result: `10000 (binary) = 16 (decimal)`
- [ ] Step-by-step explanation displays
- [ ] Enter `1111` and `0001` → Result: `10000 (binary) = 16 (decimal)`
- [ ] Enter `1` and `1` → Result: `10 (binary) = 2 (decimal)`
- [ ] Enter `0` and `0` → Result: `0 (binary) = 0 (decimal)`

#### Subtraction Tests
- [ ] Select "Subtraction" (button highlights)
- [ ] Enter `1010` and `0110` → Result: `0100 (binary) = 4 (decimal)`
- [ ] Enter `1111` and `0101` → Result: `1010 (binary) = 10 (decimal)`
- [ ] Enter `1010` and `1010` → Result: `0 (binary) = 0 (decimal)`

#### Invalid Subtraction
- [ ] Enter `0110` and `1010` → Error: "Result would be negative..."
- [ ] Enter `0` and `1` → Error: "Result would be negative..."

#### Invalid Input
- [ ] Empty first field → Error: "Please enter both binary numbers"
- [ ] Empty second field → Error: "Please enter both binary numbers"
- [ ] Enter `123` in first field → Error: "Invalid binary number..."
- [ ] Enter `abc` in second field → Error: "Invalid binary number..."

#### UI Interactions
- [ ] Switch between Addition/Subtraction → Selected button highlights
- [ ] Click "Clear" → All inputs clear, result disappears
- [ ] Result box shows binary and decimal results
- [ ] Step-by-step explanation displays correctly formatted

### Navigation Testing
- [ ] Click "Dashboard" → Navigate to /
- [ ] Click "Convert" → Navigate to /convert
- [ ] Click "Calculate" → Navigate to /calculate
- [ ] Active page highlights in navigation
- [ ] Browser back/forward buttons work correctly

### Responsive Design
- [ ] Resize browser to mobile width (< 768px)
- [ ] Cards stack vertically on mobile
- [ ] Navigation remains accessible
- [ ] Input fields are full width
- [ ] Buttons stack or remain accessible

---

## 🔌 Backend API Testing

### Using curl (Command Line)

#### Health Check
```bash
curl http://localhost:5000/api/health
```
**Expected:** `{ "success": true, "message": "Binary Converter API is running", ... }`

#### Binary to Decimal - Valid
```bash
curl -X POST http://localhost:5000/api/convert/binary-to-decimal \
  -H "Content-Type: application/json" \
  -d "{\"binary\":\"1010\"}"
```
**Expected:** `{ "success": true, "input": "1010", "output": 10, ... }`

#### Binary to Decimal - Invalid
```bash
curl -X POST http://localhost:5000/api/convert/binary-to-decimal \
  -H "Content-Type: application/json" \
  -d "{\"binary\":\"123\"}"
```
**Expected:** `{ "success": false, "error": "Invalid binary number..." }`

#### Addition
```bash
curl -X POST http://localhost:5000/api/calculate/addition \
  -H "Content-Type: application/json" \
  -d "{\"binary1\":\"1010\",\"binary2\":\"0110\"}"
```
**Expected:** `{ "success": true, "result": "10000", "decimal": 16, "steps": "...", ... }`

#### Subtraction
```bash
curl -X POST http://localhost:5000/api/calculate/subtraction \
  -H "Content-Type: application/json" \
  -d "{\"binary1\":\"1010\",\"binary2\":\"0110\"}"
```
**Expected:** `{ "success": true, "result": "0100", "decimal": 4, "steps": "...", ... }`

#### Subtraction - Negative Result
```bash
curl -X POST http://localhost:5000/api/calculate/subtraction \
  -H "Content-Type: application/json" \
  -d "{\"binary1\":\"0110\",\"binary2\":\"1010\"}"
```
**Expected:** `{ "success": false, "error": "Result would be negative..." }`

### Using Postman/Thunder Client

#### Setup
1. Create new collection: "Binary Converter API"
2. Set base URL: `http://localhost:5000`

#### Test Cases

**1. Health Check**
- Method: GET
- URL: `/api/health`
- Expected: 200 OK

**2. Convert - Valid**
- Method: POST
- URL: `/api/convert/binary-to-decimal`
- Body: `{ "binary": "1010" }`
- Expected: 200 OK, output: 10

**3. Convert - Invalid**
- Method: POST
- URL: `/api/convert/binary-to-decimal`
- Body: `{ "binary": "123" }`
- Expected: 400 Bad Request

**4. Addition**
- Method: POST
- URL: `/api/calculate/addition`
- Body: `{ "binary1": "1010", "binary2": "0110" }`
- Expected: 200 OK, result: "10000"

**5. Subtraction**
- Method: POST
- URL: `/api/calculate/subtraction`
- Body: `{ "binary1": "1010", "binary2": "0110" }`
- Expected: 200 OK, result: "0100"

---

## 🐛 Browser Console Testing

### Open DevTools (F12)

#### Network Tab
- [ ] All API requests return 200 (success) or 400 (validation error)
- [ ] No 500 errors (server errors)
- [ ] Response times < 100ms
- [ ] CORS headers present

#### Console Tab
- [ ] No JavaScript errors
- [ ] No React warnings
- [ ] Backend logs visible in terminal

---

## 📊 Test Results Template

```
Date: ___________
Tester: ___________

Frontend Tests:
✅ Dashboard Page: PASS / FAIL
✅ Convert Page: PASS / FAIL
✅ Calculate Page: PASS / FAIL
✅ Navigation: PASS / FAIL
✅ Responsive Design: PASS / FAIL

Backend Tests:
✅ Health Check: PASS / FAIL
✅ Convert API: PASS / FAIL
✅ Addition API: PASS / FAIL
✅ Subtraction API: PASS / FAIL
✅ Error Handling: PASS / FAIL

Issues Found:
1. ___________
2. ___________
3. ___________

Notes:
___________
```

---

## 🔍 Common Issues & Solutions

### Issue: Frontend shows "Network Error"
**Solution:** Check if backend is running on port 5000

### Issue: CORS Error
**Solution:** Verify CORS is enabled in `backend/server.js`

### Issue: Port Already in Use
**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue: Module Not Found
**Solution:**
```bash
cd backend  # or frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue: Build Errors
**Solution:**
```bash
cd frontend
npm run build
# Check for errors in output
```

---

## ✅ Final Checklist Before Deployment

- [ ] All frontend tests pass
- [ ] All backend tests pass
- [ ] No console errors
- [ ] Build completes successfully (`npm run build`)
- [ ] README.md is complete
- [ ] .gitignore is configured
- [ ] Environment variables documented
- [ ] Code is committed to Git
- [ ] Repository is pushed to GitHub

---

**Happy Testing! 🎉**
