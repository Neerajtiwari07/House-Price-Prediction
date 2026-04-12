import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

function Model() {
  const data = [
    { feature: "Area", importance: 60 },
    { feature: "Rooms", importance: 20 },
    { feature: "Age", importance: 10 },
    { feature: "City", importance: 7 },
    { feature: "State", importance: 3 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-10">
      <h1 className="text-4xl font-bold text-center mb-10">
        Machine Learning Model 🧠
      </h1>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-bold mb-3">Algorithm</h2>
          <p>
            This project uses <b>XGBoost Regressor</b>, a powerful ensemble
            learning algorithm used in real-world ML systems.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-bold mb-3">Model Accuracy</h2>
          <p>
            Achieved an excellent <b>R² score of 0.94</b> on test data.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg md:col-span-2">
          <h2 className="text-xl font-bold mb-4 text-center">
            Feature Importance 📊
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <XAxis dataKey="feature" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="importance" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}

export default Model;
