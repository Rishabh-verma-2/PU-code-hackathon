# 🌾 Farmer Copilot (SmartFasal) [Hackathon Project]

**Farmer Copilot (SmartFasal)** is a platform designed to empower farmers with real-time price visibility and market insights, reducing dependency on middlemen.

---

## 📂 Project Structure

The project is divided into two main directories:

-   **`frontend/`**: The Next.js based user interface.
-   **`Backend/`**: The Node.js/Express backend API.

---

## 🛠 Tech Stack

### Frontend
-   **Framework**: Next.js (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS

### Backend
-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **Database**: MongoDB (Mongoose)
-   **Authentication**: JWT & OTP (Twilio/Mock), bcryptjs

---

## ⚙️ Prerequisites

Ensure you have the following installed:
-   Node.js (v18+)
-   npm
-   Git
-   MongoDB (Local or Atlas URI)

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Rishabh-verma-2/PU-code-hackathon.git
cd PU-code-hackathon
```

### 2️⃣ Backend Setup

Navigate to the backend directory:
```bash
cd Backend
```

Install dependencies:
```bash
npm install
```

**Environment Variables**:
Create a `.env` file in `Backend/` with the following:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:
```bash
npm run dev
```
The server will run on `http://localhost:5000`.

### 3️⃣ Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the frontend development server:
```bash
npm run dev
```
The application will run on `http://localhost:3000`.

---

## 🌿 Git Workflow & Collaboration

### Branching Strategy
-   **`main`**: Stable, production-ready code. **Do not push directly to main.**
-   **Feature Branches**: Create a new branch for every feature or fix.

### How to Contribute

1.  **Checkout to your feature branch**:
    ```bash
    git checkout -b feature-name
    # Example: git checkout -b authentication-flow
    ```

2.  **Make your changes**.

3.  **Commit your changes**:
    ```bash
    git add .
    git commit -m "Description of changes"
    ```

4.  **Push to GitHub**:
    ```bash
    git push origin feature-name
    ```

5.  **Create a Pull Request (PR)** on GitHub to merge your changes into the base branch (e.g., `main` or a development branch).

---

## 🔐 Authentication Features

The backend supports:
-   **OTP Login**: `POST /api/auth/send-otp` & `/api/auth/verify-otp`
-   **Registration**: `POST /api/auth/register` (Buyer/Farmer)
-   **Password Login**: `POST /api/auth/login`

---

## 📌 Features

### 👨‍🌾 Farmer Dashboard
- **Crop Listings Management**: Create, edit, and delete crop listings with detailed information
- **Market Price Tracking**: Real-time price trends with interactive charts and historical data
- **Order Management**: Track and manage incoming orders from buyers
- **Profile Management**: Update farmer profile, contact details, and farm information
- **Analytics**: View sales statistics and performance metrics

### 🛒 Buyer Dashboard
- **Browse Listings**: Search and filter available crops by category, location, and price
- **Seller Profiles**: View detailed seller information with ratings and reviews
- **Interactive Map**: Nearby seller map view with location-based search
- **Shopping Cart**: Add multiple items to cart with quantity management
- **Checkout Flow**: Complete purchase with address selection and payment options
- **Order Tracking**: Monitor order status from placement to delivery
- **Wishlist**: Save favorite listings for later
- **Notifications**: Real-time updates on orders, prices, and new listings
- **Settings**: Manage account preferences, payment methods, and privacy settings

### 🔐 Authentication
- **OTP Login**: Secure phone-based authentication
- **Registration**: Separate flows for Buyers and Farmers
- **Password Login**: Traditional email/password authentication
- **Role-based Access**: Different dashboards for Farmers and Buyers

### 🎨 UI/UX Features
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Dark Mode Support**: Eye-friendly interface options
- **Interactive Components**: Smooth animations and transitions
- **Toast Notifications**: Real-time feedback for user actions
- **Modal Dialogs**: Price trends, confirmations, and detailed views

---

## 📱 Pages & Routes

### Public Pages
- `/` - Landing page with features and pricing
- `/login` - Authentication page
- `/register` - User registration

### Farmer Routes (`/dashboard/farmer/`)
- `/dashboard/farmer` - Main dashboard with overview
- `/dashboard/farmer/listings` - Manage crop listings
- `/dashboard/farmer/orders` - View and manage orders
- `/dashboard/farmer/prices` - Market price trends
- `/dashboard/farmer/profile` - Farmer profile
- `/dashboard/farmer/settings` - Account settings

### Buyer Routes (`/dashboard/buyer/`)
- `/dashboard/buyer` - Main dashboard
- `/dashboard/buyer/listings` - Browse available crops
- `/dashboard/buyer/listings/[id]` - Crop detail page
- `/dashboard/buyer/sellers` - Nearby sellers with map view
- `/dashboard/buyer/sellers/[name]` - Seller profile page
- `/dashboard/buyer/cart` - Shopping cart
- `/dashboard/buyer/checkout` - Checkout process
- `/dashboard/buyer/orders` - Order history and tracking
- `/dashboard/buyer/orders/confirmation` - Order confirmation
- `/dashboard/buyer/wishlist` - Saved items
- `/dashboard/buyer/notifications` - Notification center
- `/dashboard/buyer/profile` - Buyer profile
- `/dashboard/buyer/settings` - Account settings
- `/dashboard/buyer/support` - Help and support

---

## 🛠 Development Status
- ✅ Frontend Structure Initialized
- ✅ Backend Structure Initialized
- ✅ Authentication Implemented
- ✅ Farmer Dashboard Complete
- ✅ Buyer Dashboard Complete
- ✅ Shopping Cart & Checkout Flow
- ✅ Order Management System
- ✅ Responsive UI Components
- 🚧 Payment Gateway Integration
- 🚧 Real-time Notifications (WebSocket)
- 🚧 Advanced Analytics Dashboard

