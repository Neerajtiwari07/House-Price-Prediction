import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function History() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");

    fetch("http://localhost:5000/history", {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setHistory(Array.isArray(data) ? data : []));
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Prediction History</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {history.map((item, index) => (
          <div key={index}
            className="bg-white p-4 rounded-xl shadow">
            <p><b>Area:</b> {item.area} sq ft</p>
            <p><b>Rooms:</b> {item.rooms}</p>
            <p><b>Age:</b> {item.age} yrs</p>
            <p><b>City:</b> {item.city}</p>
            <p><b>State:</b> {item.state}</p>
            <p className="mt-2 font-semibold text-green-600">
              ₹ {item.predicted_price.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;
