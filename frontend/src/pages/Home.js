import { Link } from "react-router-dom";
import { isLoggedIn } from "../utils/auth";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      
       
      <div className="bg-gradient-to-r from-blue-900 to-gray-900 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          
           
          <div>
            <h1 className="text-4xl font-extrabold mb-4">
              AI House Price Prediction
            </h1>

            <p className="text-gray-200 mb-6 leading-relaxed">
              A Machine Learning powered web application that predicts house
              prices based on area, number of rooms, and house age.
              Secure authentication, real-time prediction, and history tracking.
            </p>

            {!isLoggedIn() ? (
              <div className="space-x-4">
                <Link
                  to="/login"
                  className="bg-blue-600 px-6 py-2 rounded hover:bg-blue-700"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="bg-white text-gray-900 px-6 py-2 rounded hover:bg-gray-200"
                >
                  Signup
                </Link>
              </div>
            ) : (
              <Link
                to="/predict"
                className="bg-green-600 px-8 py-3 rounded hover:bg-green-700"
              >
                Predict Price →
              </Link>
            )}
          </div>

          
          <div>
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa"
              alt="AI House Prediction"
              className="rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>

       
      <div className="py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10 text-gray-800">
            How This System Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg mb-2">User Authentication</h3>
              <p className="text-gray-600 text-sm">
                Secure login & signup using JWT authentication.
                Only logged-in users can predict prices.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg mb-2">ML Price Prediction</h3>
              <p className="text-gray-600 text-sm">
                A trained Machine Learning model predicts house prices
                using area, rooms, and age.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg mb-2">Prediction History</h3>
              <p className="text-gray-600 text-sm">
                All predictions are stored securely and can be viewed later.
              </p>
            </div>

          </div>
        </div>
      </div>

       
      <div className="bg-white py-14 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          
          <img
            src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
            alt="Machine Learning Workflow"
            className="rounded-xl shadow-lg"
          />

          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Powered by Machine Learning
            </h2>

            <p className="text-gray-600 leading-relaxed">
              The system uses a trained Machine Learning regression model
              hosted on a Flask backend. The frontend communicates securely
              with the backend API to fetch real-time predictions.
            </p>
          </div>
        </div>
      </div>

      
      <footer className="bg-gray-900 text-gray-300 text-center py-4">
        © 2026 AI/ML Full Stack Project | Built with React, Flask & ML
      </footer>
    </div>
  );
}

export default Home;
