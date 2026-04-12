import { useState } from "react";
import AuthBackground from "../components/AuthBackground";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = () => {
    if (!email) return;
    setMessage("If this email exists, password reset instructions have been sent.");
  };

  return (
    <AuthBackground>
      <div className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-96 animate-[fadeIn_0.5s]">
        <h2 className="text-2xl font-bold text-center mb-2">
          Forgot Password 🔐
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Enter your registered email address
        </p>

        <input
          className="border p-3 w-full mb-4 rounded-lg focus:ring-2 focus:ring-indigo-500"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={submit}
          className="bg-indigo-600 text-white w-full py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          Send Reset Link
        </button>

        {message && (
          <p className="text-green-600 mt-4 text-center animate-pulse">
            {message}
          </p>
        )}
      </div>
    </AuthBackground>
  );
}

export default ForgotPassword;
