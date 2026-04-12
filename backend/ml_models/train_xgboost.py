import pandas as pd
import pickle

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from xgboost import XGBRegressor

# Load India dataset
df = pd.read_csv("india_house_prices.csv")

X = df[["area", "rooms", "age", "city", "state"]]
y = df["price"]

# Columns
num_features = ["area", "rooms", "age"]
cat_features = ["city", "state"]

# Preprocessing
preprocessor = ColumnTransformer(
    transformers=[
        ("num", "passthrough", num_features),
        ("cat", OneHotEncoder(handle_unknown="ignore"), cat_features)
    ]
)

# XGBoost model
model = XGBRegressor(
    n_estimators=350,
    learning_rate=0.07,
    max_depth=6,
    subsample=0.85,
    colsample_bytree=0.85,
    random_state=42
)

pipeline = Pipeline(steps=[
    ("preprocess", preprocessor),
    ("model", model)
])

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

pipeline.fit(X_train, y_train)

score = pipeline.score(X_test, y_test)
print(f"✅ XGBoost trained | R² Score: {score:.2f}")

# Save model
with open("house_price_xgb.pkl", "wb") as f:
    pickle.dump(pipeline, f)

print("✅ Model saved as house_price_xgb.pkl")
