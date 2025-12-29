# 🌾 SmartFasal

SmartFasal is a comprehensive platform empowering farmers with price transparency, direct market access, and vital agricultural information. This codebase represents the Frontend MVP built with Next.js.

---

## 📌 Features

### 🚜 Farmer Dashboard
A central hub for farmers to manage their activities:
- **Responsive Navigation**:
    - **Mobile**: Dedicated Bottom Navigation bar for easy thumb access.
    - **Desktop**: Collapsible Sidebar for efficient screen real estate usage.
- **Scroll-Aware Navbar**: Automatically hides on scroll down to maximize view area on mobile.

### 📋 Key Modules
- **Market Prices**: View real-time prices from different Mandis (`/dashboard/prices`).
- **My Listings**: Manage crop sales with 'Active' and 'Sold' history tabs (`/dashboard/listings`).
- **Buyer Requests**: View and accept matched offers from buyers.
- **Agri News**: Stay informed with categorized news (Market, Government, Weather) at `/dashboard/news`.
- **Profile**: manage personal details and app settings (`/dashboard/profile`).
- **Notifications**: Alerts for bids, price changes, and system updates.

### 🌐 Internationalization
- **Language Support**: UI-ready language toggle (English/Hindi) integrated into the Navbar.

---

## 🛠 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: SVG / Heroicons (via code)
- **State Management**: React Hooks (`useState`, `useEffect`, `useContext`)

---

## 🚀 Getting Started

### 1️⃣ Clone & Install
```bash
git clone https://github.com/Rishabh-verma-2/PU-code-hackathon.git
cd PU-code-hackathon
npm install
```

### 2️⃣ Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## � Project Structure

- `src/app`: App Router pages and layouts.
    - `dashboard/`: Protected farmer routes.
    - `(auth)/`: Authentication routes (login/signup).
- `src/components`: Reusable UI components.
    - `Navbar.tsx`: Main top navigation.
    - `Sidebar.tsx`: Desktop left navigation.
    - `BottomNav.tsx`: Mobile bottom navigation.
- `src/context`: React contexts (e.g., Language).

---

## 👥 Branch Strategy

| Branch Name | Purpose                |
| ----------- | ---------------------- |
| `main`      | Stable / Production    |
| `setup-ui`  | Active Development     |

---

## 🤝 Contribution

1. Create a new branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m "Add amazing feature"`
3. Push to branch: `git push origin feature/your-feature`
4. Open a Pull Request.
