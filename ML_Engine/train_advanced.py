import pandas as pd
import numpy as np
import xgboost as xgb
from pymongo import MongoClient
import pickle
import os
from sklearn.preprocessing import LabelEncoder

# --- Configuration ---
MONGO_URI = "mongodb+srv://rishabhverma2626_db_user:vlbZze8ZO5Eg9Fsw@cluster0.rplwbep.mongodb.net/?appName=Cluster0"
DB_NAME = "test"
MODEL_PATH = "ML_Engine/models"

def load_data_from_db():
    print("Loading REAL data from 'historicalprices' collection...")
    client = MongoClient(MONGO_URI)
    db = client.get_database(DB_NAME)
    # Using the SEPARATE historical collection now
    collection = db["historicalprices"]
    
    # Fetch all records
    # Limit fields to what we need to save RAM
    cursor = collection.find({}, { 
        "commodity": 1, "state": 1, "district": 1, "modal_price": 1, "arrival_date": 1, "_id": 0
    })
    
    rows = list(cursor)
    print(f"Fetched {len(rows)} raw records.")
    return pd.DataFrame(rows)

def train_advanced_model():
    if not os.path.exists(MODEL_PATH):
        os.makedirs(MODEL_PATH)

    df = load_data_from_db()
    
    if df.empty:
        print("No data found in DB. Please run 'fetchHistory.js' first.")
        return

    # Preprocessing
    # Parse DD/MM/YYYY date format
    df['date'] = pd.to_datetime(df['arrival_date'], dayfirst=True, errors='coerce')
    df = df.dropna(subset=['date', 'modal_price']) # Drop bad dates/prices
    
    df['day_of_year'] = df['date'].dt.dayofyear
    df['year'] = df['date'].dt.year
    df['month'] = df['date'].dt.month
    
    # Filter out extreme outliers (bad data from API)
    # df = df[df['modal_price'] < 20000] 
    
    commodities = df['commodity'].unique()
    print(f"Found {len(commodities)} unique commodities.")
    
    for crop in commodities:
        # Skip weird/rare crops to save time/space
        # crop_df = df[df['commodity'] == crop]
        # if len(crop_df) < 50: continue

        print(f"Training model for {crop}...")
        crop_df = df[df['commodity'] == crop].copy()
        
        if len(crop_df) < 10:
            print(f"  > Skipping {crop} (not enough data)")
            continue
            
        # Encoders
        le_state = LabelEncoder()
        le_district = LabelEncoder()
        
        # Fit encoders
        # Handle string conversion to avoid type errors
        crop_df['state'] = crop_df['state'].astype(str)
        crop_df['district'] = crop_df['district'].astype(str)
        
        crop_df['state_enc'] = le_state.fit_transform(crop_df['state'])
        crop_df['district_enc'] = le_district.fit_transform(crop_df['district'])
        
        # Features & Target
        X = crop_df[['state_enc', 'district_enc', 'day_of_year', 'year']]
        y = crop_df['modal_price']
        
        # Train XGBoost
        model = xgb.XGBRegressor(objective='reg:squarederror', n_estimators=50)
        model.fit(X, y)
        
        # Save Artifacts
        artifacts = {
            "model": model,
            "le_state": le_state,
            "le_district": le_district
        }
        
        # Sanitize filename
        safe_name = crop.replace("/", "_").replace(" ", "_").lower()
        with open(f"{MODEL_PATH}/{safe_name}_model.pkl", "wb") as f:
            pickle.dump(artifacts, f)
            
    print("All models trained and saved.")

if __name__ == "__main__":
    train_advanced_model()
