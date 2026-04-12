import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../components/Loader";
import AuthBackground from "../components/AuthBackground";
import { isLoggedIn } from "../utils/auth";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

   
  useEffect(() => {
    if (isLoggedIn()) {
      navigate("/predict");
    }
  }, [navigate]);

  const login = async () => {
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        navigate("/predict");
      } else {
        setError(data.error || "Invalid email or password");
      }
    } catch {
      setError("Server not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthBackground>
      <div className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-96">
        <h2 className="text-3xl font-bold text-center mb-2">
          Welcome Back 👋
        </h2>

        <p className="text-center text-gray-600 mb-6">
          Login to continue predicting prices
        </p>

        <input
          className="border p-3 w-full mb-4 rounded-lg"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border p-3 w-full mb-6 rounded-lg"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          disabled={loading}
          className="bg-blue-600 text-white w-full py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex justify-center"
        >
          {loading ? <Loader /> : "Login"}
        </button>

        <p className="text-center mt-4 text-sm">
          <Link to="/forgot-password" className="text-blue-600 hover:underline">
            Forgot Password?
          </Link>
        </p>

        {error && (
          <p className="text-red-600 mt-4 text-center">
            {error}
          </p>
        )}
      </div>
    </AuthBackground>
  );
}

export default Login;
