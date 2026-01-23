# Project Setup & Installation Guide

Follow these steps to install and run the project on a new machine.

## Prerequisites
Ensure strict versions are not required, but generally:
*   **Node.js**: v18 or higher
*   **Python**: v3.9 or higher
*   **MongoDB**: Running locally or a cloud connection string.

---

## 1. Backend Installation (Node.js)

1.  Navigate to the `Backend` directory:
    ```bash
    cd Backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  **Environment Variables**:
    Create a `.env` file in the `Backend` directory with the following keys:
    ```env
    PORT=5001
    MONGO_URI=mongodb://localhost:27017/mandidb
    DATA_GOV_API_KEY=your_api_key_from_data_gov_in
    ```
4.  Start the server:
    ```bash
    npm run dev
    ```

---

## 2. Frontend Installation (Next.js)

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    The app should be running at `http://localhost:3000`.

---

## 3. ML Engine Installation (Python)

1.  Navigate to the `ML_Engine` directory:
    ```bash
    cd ML_Engine
    ```
2.  (Optional) Create and activate a Virtual Environment:
    ```bash
    python3 -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```
3.  Install Python dependencies:
    ```bash
    pip install -r requirements.txt
    ```
    *Note: Ensure `scikit-learn`, `pandas`, `pymongo`, `xgboost` are installed.*

---

## 4. Running the Machine Learning Pipeline

*   **To Fetch Historical Data**:
    ```bash
    node Backend/scripts/fetchHistory.js
    ```
*   **To Train Models**:
    ```bash
    python3 ML_Engine/train_advanced.py
    ```
*   The API will automatically call `predict_on_demand.py` when you use the "Price Predictor" on the frontend.
