import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
    
      localStorage.setItem("currentUser", JSON.stringify(user));
      navigate("/"); 
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-800 via-gray-900 to-black">
      <form
        onSubmit={handleLogin}
        className="bg-gray-100 p-8 rounded-xl shadow-2xl w-96 border-2 border-black text-gray-900"
        style={{
          boxShadow:
            "0 8px 30px rgba(0,0,0,0.3), inset 0 0 15px rgba(255,255,255,0.05)",
        }}
      >
        <h2 className="text-3xl font-extrabold mb-6 text-center text-black tracking-wide">
          Login
        </h2>

        {error && (
          <p className="text-red-600 text-sm mb-4 text-center font-semibold">
            {error}
          </p>
        )}

        <div className="mb-4">
          <label className="block mb-1 font-semibold text-black">Email</label>
          <input
            type="email"
            className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-black transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold text-black">Password</label>
          <input
            type="password"
            className="w-full border border-gray-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-black transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded-lg font-bold hover:bg-white hover:text-black border-2 border-black transition duration-300"
        >
          Login
        </button>

        <p className="mt-4 text-sm text-center text-black">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-black hover:text-white hover:bg-black px-2 py-1 rounded transition"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
