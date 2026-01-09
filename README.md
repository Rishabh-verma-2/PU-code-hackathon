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

## 📌 Status
-   ✅ Frontend Structure Initialized
-   ✅ Backend Structure Initialized
-   ✅ Authentication Implemented
-   🚧 UI & Core Features Development
