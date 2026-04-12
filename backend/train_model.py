import pandas as pd
from sklearn.linear_model import LinearRegression
import pickle

# Load data
df = pd.read_csv("ml_models/house_data.csv")

X = df[["area", "rooms", "age"]]
y = df["price"]

# Train model
model = LinearRegression()
model.fit(X, y)

# Save model
with open("ml_models/house_price_model.pkl", "wb") as f:
    pickle.dump(model, f)

print("Model trained and saved successfully")
