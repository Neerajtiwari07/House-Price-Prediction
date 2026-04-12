import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { isLoggedIn, logout } from "./utils/auth";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Predict from "./pages/Predict";
import History from "./pages/History";
import CityAnalysis from "./pages/CityAnalysis";
import Model from "./pages/ModelInfo";
import About from "./pages/About";

function App() {
  useEffect(() => {
    if (!isLoggedIn()) {
      logout();
    }
  }, []);

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route
          path="/predict"
          element={
            <ProtectedRoute>
              <Predict />
            </ProtectedRoute>
          }
        />

        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          }
        />

        <Route path="/city-analysis" element={<CityAnalysis />} />
        <Route path="/model" element={<Model />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
