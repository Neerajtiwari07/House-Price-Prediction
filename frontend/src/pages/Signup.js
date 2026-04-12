import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import AuthBackground from "../components/AuthBackground";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const signup = async () => {
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(data.message);
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setError(data.message);
      }
    } catch {
      setError("Server not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthBackground>
      <div className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-96 animate-[fadeIn_0.5s_ease-in-out]">
        <h2 className="text-3xl font-bold text-center mb-2">
          Create Account 🚀
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Start predicting house prices
        </p>

        <input
          className="border p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border p-3 w-full mb-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={signup}
          disabled={loading}
          className="bg-green-600 text-white w-full py-3 rounded-lg font-semibold hover:bg-green-700 transition flex justify-center"
        >
          {loading ? <Loader /> : "Signup"}
        </button>

        {message && (
          <p className="text-green-600 mt-4 text-center animate-pulse">
            {message}
          </p>
        )}

        {error && (
          <p className="text-red-600 mt-4 text-center animate-pulse">
            {error}
          </p>
        )}
      </div>
    </AuthBackground>
  );
}

export default Signup;
