from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity
)
from datetime import timedelta
from models import db, User, Prediction
import pandas as pd
import pickle
import os

# ---------------- APP SETUP ----------------
app = Flask(__name__)
CORS(app)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

# 🔐 JWT CONFIG (IMPORTANT FIX)
app.config["JWT_SECRET_KEY"] = "secret-key"
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=2)  # 👈 FIX

db.init_app(app)
bcrypt = Bcrypt(app)
jwt = JWTManager(app)

with app.app_context():
    db.create_all()

# ---------------- LOAD ML MODEL ----------------
MODEL_PATH = os.path.join("ml_models", "house_price_xgb.pkl")

with open(MODEL_PATH, "rb") as f:
    model = pickle.load(f)

print("✅ XGBoost model loaded successfully")

# ---------------- ROUTES ----------------

@app.route("/")
def home():
    return "Backend running successfully"

# ---------- SIGNUP ----------
@app.route("/signup", methods=["POST"])
def signup():
    data = request.json

    if User.query.filter_by(email=data["email"]).first():
        return jsonify({"message": "User already exists"}), 400

    hashed_password = bcrypt.generate_password_hash(
        data["password"]
    ).decode("utf-8")

    user = User(
        name=data["name"],
        email=data["email"],
        password=hashed_password
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "Account created successfully"}), 201


# ---------- LOGIN ----------
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    user = User.query.filter_by(email=data["email"]).first()

    if not user:
        return jsonify({"error": "User not found"}), 404

    if not bcrypt.check_password_hash(user.password, data["password"]):
        return jsonify({"error": "Invalid password"}), 401

    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token})



# ---------- PREDICT ----------
@app.route("/predict", methods=["POST"])
@jwt_required()
def predict():
    try:
        user_id = get_jwt_identity()
        data = request.json

        input_df = pd.DataFrame([{
            "area": data["area"],
            "rooms": data["rooms"],
            "age": data["age"],
            "city": data["city"],
            "state": data["state"]
        }])

        price = int(model.predict(input_df)[0])

        prediction = Prediction(
            user_id=user_id,
            area=data["area"],
            rooms=data["rooms"],
            age=data["age"],
            city=data["city"],
            state=data["state"],
            predicted_price=price
        )

        db.session.add(prediction)
        db.session.commit()

        return jsonify({"predicted_price": price})

    except Exception as e:
        print("PREDICT ERROR:", e)
        return jsonify({"error": "Prediction failed"}), 500


# ---------- HISTORY ----------
@app.route("/history", methods=["GET"])
@jwt_required()
def history():
    user_id = get_jwt_identity()
    predictions = Prediction.query.filter_by(user_id=user_id).all()

    result = []
    for p in predictions:
        result.append({
            "area": p.area,
            "rooms": p.rooms,
            "age": p.age,
            "city": p.city,
            "state": p.state,
            "predicted_price": p.predicted_price
        })

    return jsonify(result)


# ---------------- RUN APP ----------------
if __name__ == "__main__":
    app.run(debug=True)
