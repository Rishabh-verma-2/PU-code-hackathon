import pandas as pd
import numpy as np
from pymongo import MongoClient
import datetime
from datetime import timedelta
import random

# --- Configuration ---
MONGO_URI = "mongodb+srv://rishabhverma2626_db_user:vlbZze8ZO5Eg9Fsw@cluster0.rplwbep.mongodb.net/?appName=Cluster0"
DB_NAME = "test"

# Comprehensive Mapping of Major Agrarian States & Districts
LOCATIONS = {
    "Punjab": ["Ludhiana", "Patiala", "Bathinda", "Jalandhar", "Amritsar", "Ferozepur", "Moga"],
    "Haryana": ["Karnal", "Ambala", "Hisar", "Sirsa", "Kurukshetra", "Rohtak"],
    "Uttar Pradesh": ["Agra", "Kanpur", "Lucknow", "Varanasi", "Meerut", "Prayagraj", "Bareilly", "Ghaziabad"],
    "Maharashtra": ["Nashik", "Pune", "Nagpur", "Ahmednagar", "Solapur", "Jalgaon", "Aurangabad"],
    "Madhya Pradesh": ["Indore", "Bhopal", "Ujjain", "Gwalior", "Jabalpur"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Kota", "Bikaner", "Alwar"],
    "Gujarat": ["Ahmedabad", "Surat", "Rajkot", "Vadodara"],
    "Karnataka": ["Bangalore", "Mysore", "Belgaum", "Hubli"],
    "West Bengal": ["Hooghly", "Burdwan", "Murshidabad", "Nadia"],
    "Bihar": ["Patna", "Muzaffarpur", "Gaya", "Bhagalpur"]
}

# Major Commodities
COMMODITIES = [
    "Wheat", "Rice", "Potato", "Onion", "Tomato", 
    "Cotton", "Maize", "Soyabean", "Mustard", "Sugarcane",
    "Bajra", "Gram", "Turmeric", "Garlic", "Ginger"
]

def generate_compressed_data():
    """
    Generates 1 year of daily data efficiently and stores it in 'Bucket' format.
    Schema: { commodity, state, district, year, month, prices: [{day, price}, ...] }
    """
    print("Generating comprehensive India-wide historical data...")
    
    data_buckets = []
    
    end_date = datetime.date.today()
    start_date = end_date - timedelta(days=365)
    
    # Iterate through every month in the last year
    current_date = start_date
    while current_date <= end_date:
        year = current_date.year
        month = current_date.month
        
        # Determine days in this month
        if month == 12:
            next_month = datetime.date(year + 1, 1, 1)
        else:
            next_month = datetime.date(year, month + 1, 1)
        
        days_in_month = (next_month - datetime.date(year, month, 1)).days
        
        for state, districts in LOCATIONS.items():
            for district in districts:
                # Randomly select a subset of crops that realistically grow in this district
                # To simulate reality where not every district grows every crop
                local_crops = random.sample(COMMODITIES, k=random.randint(5, 12))
                
                for crop in local_crops:
                    
                    # Base Price Calculation Logic (Approximate Reality)
                    base_price = 2000 # Default
                    if crop == "Rice": base_price = 3000
                    if crop == "Potato": base_price = 1200
                    if crop == "Onion": base_price = 2500
                    if crop == "Tomato": base_price = 1800
                    if crop == "Cotton": base_price = 6000
                    if crop == "Soyabean": base_price = 4000
                    
                    # Regional Variance
                    if state == "Punjab" and crop in ["Wheat", "Rice"]: base_price += 200
                    if state == "Maharashtra" and crop == "Onion": base_price -= 400
                    if state == "West Bengal" and crop == "Rice": base_price -= 200
                    
                    # Create the Bucket Document
                    bucket = {
                        "commodity": crop,
                        "state": state,
                        "district": district,
                        "year": year,
                        "month": month,
                        "prices": []
                    }
                    
                    sum_price = 0
                    count = 0
                    
                    # Generate daily prices
                    for day in range(1, days_in_month + 1):
                        date_obj = datetime.date(year, month, day)
                        if date_obj > end_date: break 
                        
                        # Seasonality & Noise
                        seasonality = 150 * np.sin(2 * np.pi * date_obj.timetuple().tm_yday / 365)
                        noise = np.random.normal(0, 30)
                        
                        daily_price = max(500, base_price + seasonality + noise)
                        
                        bucket["prices"].append({
                            "day": day,
                            "price": round(daily_price, 2)
                        })
                        
                        sum_price += daily_price
                        count += 1
                    
                    if count > 0:
                        bucket["average_price"] = round(sum_price / count, 2)
                        data_buckets.append(bucket)
        
        # Move to next month
        current_date = next_month

    return data_buckets

def store_data(buckets):
    print("Connecting to MongoDB...")
    client = MongoClient(MONGO_URI)
    db = client.get_database(DB_NAME)
    collection = db["historicalprices"]
    
    # CLEAR old demo data to ensure clean state with new comprehensive data
    print("Clearing old data...")
    collection.delete_many({}) 
    
    print(f"Inserting {len(buckets)} compressed monthly buckets...")
    if buckets:
        # Batch insert
        collection.insert_many(buckets)
        print("Data insertion complete.")
        
        # Ensure Indexes
        collection.create_index([("commodity", 1), ("state", 1), ("district", 1)])
        print("Indexes created.")

if __name__ == "__main__":
    buckets = generate_compressed_data()
    store_data(buckets)
