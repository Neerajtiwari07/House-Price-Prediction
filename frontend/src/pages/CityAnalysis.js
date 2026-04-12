import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function CityAnalysis() {
  const data = [
    { city: "Lucknow", price: 5800000 },
    { city: "Noida", price: 8200000 },
    { city: "Delhi", price: 9500000 },
    { city: "Mumbai", price: 12500000 },
    { city: "Pune", price: 7800000 },
    { city: "Bengaluru", price: 8800000 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-indigo-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-10">
        City-wise House Price Analysis 📊
      </h1>

      <div className="max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-xl">

        <p className="text-center text-gray-600 mb-6">
          This chart shows the average house prices across major Indian cities
          based on historical and simulated data.
        </p>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="city" />
            <YAxis />
            <Tooltip formatter={(value) => `₹ ${value.toLocaleString()}`} />
            <Bar dataKey="price" fill="#4f46e5" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

      </div>
    </div>
  );
}

export default CityAnalysis;