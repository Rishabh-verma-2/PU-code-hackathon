# 🌾 Farmer Copilot (SmartFasal) [Hackathon Project]

**Farmer Copilot (SmartFasal)** is an AI-powered platform designed to empower farmers with real-time price visibility, market insights, and predictive analytics, reducing dependency on middlemen.

---

## 🚀 Key Innovations

### 🧠 AI Price Prediction Engine
- **Custom ML Models**: Uses historical data to forecast crop prices for the next 7-30 days.
- **Smart Fallback System**: Automatically switches between trained XGBoost/RandomForest models and a robust market simulation engine ensures users always get a price estimate, even for rare crops or new locations.
- **Trend Analysis**: Visualizes price trends (Up/Down/Stable) to help farmers decide when to sell.

### 🌦️ Smart Weather System
- **Hyper-Local Forecasting**: Integrates with OpenMeteo API to provide precise weather data.
- **Intelligent Geocoding**: Features a custom location resolver that handles ambiguous inputs (e.g., differentiating "Odisha, India" from places in Europe) and gracefully falls back to regional defaults if GPS data is missing.
- **Crop Advisory**: Weather-based recommendations for irrigation and harvesting.

---

## 📂 Project Structure

- **`frontend/`**: Next.js (App Router) User Interface.
- **`Backend/`**: Node.js/Express API Gateway & Logic.
- **`ML_Engine/`**: Python-based Machine Learning service for price forecasting.

---

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Lucide Icons
- **State**: React Context & Hooks

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT, OTP (2Factor/Mock), bcryptjs

### AI & Machine Learning
- **Languages**: Python 3.9+
- **Libraries**: Pandas, Scikit-learn, XGBoost, NumPy
- **Integration**: Child Process spawning from Node.js for on-demand predictions.

---

## ⚙️ Prerequisites

- Node.js (v18+)
- Python 3.9+ (with pip)
- MongoDB (Local or Atlas)

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/Rishabh-verma-2/PU-code-hackathon.git
cd PU-code-hackathon
```

### 2️⃣ Backend & ML Setup
```bash
cd Backend
npm install

# Create .env file
echo "PORT=5001
MONGO_URI=mongodb://localhost:27017/smartfasal
JWT_SECRET=supersecretkey
SKIP_OTP_SMS=true" > .env

# Install Python Dependencies
cd ../ML_Engine
pip install -r requirements.txt
```
Start the server:
```bash
# From Backend directory
npm run dev
```

### 3️⃣ Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
Access the app at `http://localhost:3000`.

---

## 🌿 Git Workflow
- **`main`**: Production-ready code.
- **`working-application`**: Active development branch.

---

## 📌 Features Overview

### 👨‍🌾 Farmer Dashboard
- **Smart Listing Creation**: dedicated page for adding crops with photo uploads.
- **Price Intelligence**: "Check Price" feature to see market rates before listing.
- **Order Management**: Accept/Reject incoming orders.

### 🛒 Buyer Dashboard
- **AI-Powered Discovery**: "Get AI Advice" to find the best value crops.
- **Location-Aware Weather**: Auto-detected weather widget for logistics planning.
- **Cross-Market Search**: Find sellers across districts.

---

## 🛠 Status
- ✅ **Core Platform**: Auth, Dashboards, Listings, Orders.
- ✅ **AI Integration**: Price Prediction & Fallback logic active.
- ✅ **Stability**: 400/500 Error handlers & Hydration fixes implemented.
- 🚧 **Advanced**: WebSocket Notifications (In Progress).
