import random
import pandas as pd

# City data with base price per sq ft
data = {
    "Delhi": {"state": "Delhi", "price": 14000},
    "Mumbai": {"state": "Maharashtra", "price": 18000},
    "Bangalore": {"state": "Karnataka", "price": 10000},
    "Chennai": {"state": "Tamil Nadu", "price": 9000},
    "Hyderabad": {"state": "Telangana", "price": 8500},
    "Pune": {"state": "Maharashtra", "price": 9500},
    "Lucknow": {"state": "Uttar Pradesh", "price": 5000},
    "Kanpur": {"state": "Uttar Pradesh", "price": 4500},
    "Patna": {"state": "Bihar", "price": 3800},
    "Indore": {"state": "Madhya Pradesh", "price": 5200},
    "Bhopal": {"state": "Madhya Pradesh", "price": 4800},
    "Jaipur": {"state": "Rajasthan", "price": 6000},
    "Kolkata": {"state": "West Bengal", "price": 7500},
    "Ahmedabad": {"state": "Gujarat", "price": 7000}
}

rows = []

for _ in range(12000):
    city = random.choice(list(data.keys()))
    state = data[city]["state"]
    base_price = data[city]["price"]

    area = random.randint(400, 3000)     # sq ft
    rooms = random.randint(1, 6)
    age = random.randint(0, 25)

    price = area * base_price * random.uniform(0.8, 1.25)

    rows.append([
        area, rooms, age, city, state, int(price)
    ])

df = pd.DataFrame(
    rows,
    columns=["area", "rooms", "age", "city", "state", "price"]
)

df.to_csv("india_house_prices.csv", index=False)

print("✅ india_house_prices.csv generated successfully")
print("Total rows:", len(df))
