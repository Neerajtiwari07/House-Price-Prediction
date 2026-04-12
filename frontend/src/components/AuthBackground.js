function AuthBackground({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-400">
      
     
      <div className="absolute top-[-100px] left-[-100px] w-72 h-72 bg-white/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-purple-300/30 rounded-full blur-3xl"></div>

      {children}
    </div>
  );
}

export default AuthBackground;
