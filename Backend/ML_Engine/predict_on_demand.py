import sys
import pickle
import pandas as pd
import json
import datetime
import os
import random

# usage: python3 predict_on_demand.py <commodity> <state> <district> <date:YYYY-MM-DD>

MODEL_PATH = "ML_Engine/models"

# To suppress scikit-learn warnings about version mismatch if any
import warnings
warnings.filterwarnings("ignore")

MOCK_BASE_PRICES = {
    "onion": 2500,
    "potato": 1800,
    "tomato": 3000,
    "wheat": 2200,
    "rice": 2800,
    "maize": 1900,
    "bitter gourd": 3500,
    "bottle gourd": 1200,
    "brinjal": 2400,
    "cabbage": 1500,
    "carrot": 3200,
    "cauliflower": 2800,
    "garlic": 8000,
    "ginger": 6000,
    "green chilli": 4500,
    "soybean": 4800,
    "mustard": 5200
}

def predict(commodity, state, district, date_str):
    try:
        # Load Model Artifacts
        model_file = f"{MODEL_PATH}/{commodity.lower()}_model.pkl"
        
        # Determine path relative to script execution
        if not os.path.exists(model_file):
            # Try absolute path based on where we think we are
            base_dir = os.path.dirname(os.path.abspath(__file__))
            model_file = os.path.join(base_dir, "models", f"{commodity.lower()}_model.pkl")
            
        if os.path.exists(model_file):
            try:
                with open(model_file, "rb") as f:
                    artifacts = pickle.load(f)
                    
                model = artifacts["model"]
                le_state = artifacts["le_state"]
                le_district = artifacts["le_district"]
                
                # Prepare Input
                target_date = pd.to_datetime(date_str)
                day_of_year = target_date.dayofyear
                year = target_date.year
                
                # Handle Unseen Labels safely
                try:
                    state_enc = le_state.transform([state])[0]
                except ValueError:
                    state_enc = 0
                    
                try:
                    district_enc = le_district.transform([district])[0]
                except ValueError:
                    district_enc = 0
                    
                # Create DataFrame
                input_data = pd.DataFrame([{
                    'state_enc': state_enc, 
                    'district_enc': district_enc, 
                    'day_of_year': day_of_year, 
                    'year': year
                }])
                
                # Predict
                predicted_price = model.predict(input_data)[0]
            except Exception as e:
                 # If model load fails weirdly, fallback
                 return simulate_price(commodity, state, district, date_str)
        else:
            return simulate_price(commodity, state, district, date_str)

        return {
            "success": True,
            "commodity": commodity,
            "location": f"{district}, {state}",
            "date": date_str,
            "predicted_price": float(predicted_price),
            "is_simulated": False
        }

    except Exception as e:
        return {"error": str(e)}

def simulate_price(commodity, state, district, date_str):
    # Fallback Simulation for Demo
    random.seed(f"{commodity}{state}{district}{date_str}") # Deterministic random
    base = MOCK_BASE_PRICES.get(commodity.lower(), 2500)
    
    # Add some variance for location/date (-15% to +15%)
    variance = random.uniform(-0.15, 0.15)
    predicted_price = base * (1 + variance)
    
    return {
        "success": True,
        "commodity": commodity,
        "location": f"{district}, {state}",
        "date": date_str,
        "predicted_price": float(predicted_price),
        "is_simulated": True
    }

if __name__ == "__main__":
    if len(sys.argv) < 5:
        print(json.dumps({"error": "Invalid arguments"}))
    else:
        result = predict(sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4])
        print(json.dumps(result))
