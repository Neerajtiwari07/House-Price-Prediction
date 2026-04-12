function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-indigo-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-10 animate-[fadeIn_0.5s]">
        About This Project 🚀
      </h1>

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-xl animate-[fadeIn_0.6s]">

        <p className="text-lg mb-4">
          This is a <b>Full Stack AI-powered House Price Prediction System</b>
          built using modern web and machine learning technologies.
        </p>

        <p className="mb-4">
          The system allows users to securely login, select their location,
          and predict house prices based on multiple real-world features.
        </p>

        <h2 className="text-2xl font-bold mt-6 mb-3">Technology Stack</h2>

        <ul className="list-disc ml-6">
          <li>Frontend: React.js, Tailwind CSS</li>
          <li>Backend: Flask, JWT Authentication</li>
          <li>Database: SQLite</li>
          <li>Machine Learning: XGBoost, Pandas, Scikit-learn</li>
        </ul>

        <h2 className="text-2xl font-bold mt-6 mb-3">Use Case</h2>

        <p>
          This project demonstrates how AI can help buyers, sellers,
          and real estate analysts estimate property prices accurately.
        </p>
      </div>
    </div>
  );
}

export default About;
