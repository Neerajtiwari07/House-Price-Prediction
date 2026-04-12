import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import indiaLocations from "../data/indiaLocations";

function Predict() {
  const navigate = useNavigate();

  const [area, setArea] = useState("");
  const [rooms, setRooms] = useState("");
  const [age, setAge] = useState("");
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔐 Protect route
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  const handlePredict = async () => {
    setError("");
    setResult(null);

    if (!area || !rooms || !age || !stateName || !city) {
      setError("All fields are required");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          area: Number(area),
          rooms: Number(rooms),
          age: Number(age),
          city: city,
          state: stateName
        })
      });

      const data = await res.json();

      if (res.ok) {
        setResult(data.predicted_price);
      } else {
        setError(data.error || "Prediction failed");
      }

    } catch (err) {
      setError("Server not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          House Price Prediction
        </h2>

        <input
          type="number"
          placeholder="Area (sq ft)"
          className="border p-2 w-full mb-3 rounded"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />

        <input
          type="number"
          placeholder="Rooms"
          className="border p-2 w-full mb-3 rounded"
          value={rooms}
          onChange={(e) => setRooms(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age (years)"
          className="border p-2 w-full mb-3 rounded"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

         
        <select
          className="border p-2 w-full mb-3 rounded"
          value={stateName}
          onChange={(e) => {
            setStateName(e.target.value);
            setCity("");
          }}
        >
          <option value="">Select State</option>
          {Object.keys(indiaLocations).map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

         
        <select
          className="border p-2 w-full mb-4 rounded"
          value={city}
          disabled={!stateName}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="">Select City</option>
          {stateName &&
            indiaLocations[stateName].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
        </select>

        <button
          onClick={handlePredict}
          disabled={loading}
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Predicting..." : "Predict Price"}
        </button>

        {result && (
          <p className="mt-4 text-center text-green-600 font-semibold">
            Predicted Price: ₹ {result.toLocaleString()}
          </p>
        )}

        {error && (
          <p className="mt-4 text-center text-red-600">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

export default Predict;
