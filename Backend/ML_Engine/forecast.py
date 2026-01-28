import pandas as pd
import numpy as np
import xgboost as xgb
from pymongo import MongoClient
import datetime
from datetime import timedelta
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error
import os

# --- Configuration ---
MONGO_URI = "mongodb+srv://rishabhverma2626_db_user:vlbZze8ZO5Eg9Fsw@cluster0.rplwbep.mongodb.net/?appName=Cluster0"
DB_NAME = "test" # Mongoose usually connects to 'test' by default if not specified, or checks connection string
# Looking at the URI, it doesn't specify db name, so it might be 'test' or 'admin'. 
# Note: Mongoose typically uses 'test' by default. I will use the 'test' database to match default Mongoose behavior.

COMMODITIES = ["Wheat", "Rice", "Potato", "Onion"]
DAYS_HISTORY = 730 # 2 Years

def generate_dummy_data(days=DAYS_HISTORY):
    """Generates realistic dummy data for 2 years."""
    data = []
    end_date = datetime.date.today()
    start_date = end_date - timedelta(days=days)
    
    dates = [start_date + timedelta(days=x) for x in range((end_date - start_date).days + 1)]
    
    for crop in COMMODITIES:
        # Base price and volatility
        base_price = 2000 if crop == "Wheat" else 3000 if crop == "Rice" else 1500 if crop == "Potato" else 2500
        volatility = 50
        
        # Seasonality effect (sin wave)
        current_price = base_price
        for date in dates:
            # Simple random walk + seasonality
            seasonality = 100 * np.sin(2 * np.pi * date.month / 12)
            noise = np.random.normal(0, volatility)
            current_price += np.random.normal(0, 10) # Daily drift
            
            # Ensure price doesn't go negative or too low
            final_price = max(500, current_price + seasonality + noise)
            
            data.append({
                "date": pd.to_datetime(date),
                "commodity": crop,
                "modal_price": round(final_price, 2)
            })
            
    return pd.DataFrame(data)

def train_and_predict():
    print("Connecting to MongoDB...")
    client = MongoClient(MONGO_URI)
    db = client.get_database("test") # Explicitly pointing to 'test' to match likely mongoose default
    predictions_col = db["pricepredictions"]
    
    # 1. Get Data (Mocking it for speed, but structure allows real fetch)
    print("Loading/Generating Historical Data...")
    df = generate_dummy_data()
    
    predictions_to_save = []
    
    for crop in COMMODITIES:
        print(f"Processing {crop}...")
        crop_df = df[df['commodity'] == crop].copy()
        crop_df = crop_df.sort_values('date')
        
        # 2. Feature Engineering
        crop_df['day_of_year'] = crop_df['date'].dt.dayofyear
        crop_df['lag_1'] = crop_df['modal_price'].shift(1)
        crop_df['lag_7'] = crop_df['modal_price'].shift(7)
        crop_df['roll_mean_7'] = crop_df['modal_price'].rolling(window=7).mean()
        
        crop_df = crop_df.dropna()
        
        if len(crop_df) < 50:
            continue

        X = crop_df[['day_of_year', 'lag_1', 'lag_7', 'roll_mean_7']]
        y = crop_df['modal_price']
        
        # 3. Train XGBoost
        model = xgb.XGBRegressor(objective='reg:squarederror', n_estimators=100)
        model.fit(X, y)
        
        # 4. Predict Next Week
        last_row = crop_df.iloc[-1]
        current_price = last_row['modal_price']
        
        # Create future feature vector
        future_features = pd.DataFrame([{
            'day_of_year': (last_row['date'] + timedelta(days=7)).dayofyear,
            'lag_1': current_price, # Proxy
            'lag_7': crop_df.iloc[-7]['modal_price'],
            'roll_mean_7': crop_df.iloc[-7:]['modal_price'].mean()
        }])
        
        predicted_price = model.predict(future_features)[0]
        
        # Determine Trend
        trend = "Rising" if predicted_price > current_price else "Falling"
        percentage_change = ((predicted_price - current_price) / current_price) * 100
        
        advice = "Hold for better rates" if trend == "Rising" else "Sell Now"
        color = "green" if trend == "Rising" else "red"
        
        print(f"  > Current: {current_price}, Predicted: {predicted_price:.2f} ({trend})")
        
        # 5. Save to DB
        prediction_doc = {
            "commodity": crop,
            "predictionDate": datetime.datetime.now(),
            "currentPrice": float(current_price),
            "predictedPrice": float(predicted_price),
            "trend": trend,
            "advice": advice,
            "percentageChange": float(percentage_change),
            "confidenceScore": 85 + np.random.randint(0, 10), # Mock confidence
            "history": crop_df.tail(30)[['date', 'modal_price']].to_dict('records') # Last 30 days for chart
        }
        predictions_to_save.append(prediction_doc)

    # Upsert into MongoDB
    if predictions_to_save:
        print("Saving to Database...")
        # Clear old predictions for demo simplicity or keep history
        # We will update based on commodity to keep one active prediction per crop
        for p in predictions_to_save:
            predictions_col.update_one(
                {"commodity": p["commodity"]},
                {"$set": p},
                upsert=True
            )
    
    print("Success! Predictions updated.")

if __name__ == "__main__":
    train_and_predict()
