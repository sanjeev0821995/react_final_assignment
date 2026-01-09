import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

const TEMP_PASSWORD = "weather@123";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== TEMP_PASSWORD) {
      setError("Invalid temporary password");
      return;
    }

    dispatch(login({ username }));
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600">
      <div className="bg-white w-[420px] rounded-2xl shadow-2xl p-8">

        {/* APP TITLE */}
        <h1 className="text-3xl font-bold text-center text-blue-600">
          My Weather App
        </h1>
        <p className="text-center text-gray-500 text-sm mt-2">
          Login to check real-time weather updates
        </p>

        {/* ERROR */}
        {error && (
          <div className="mt-4 bg-red-100 text-red-600 text-sm px-4 py-2 rounded-lg text-center">
            {error}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">

          <input
            type="text"
            placeholder="Username or Email"
            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Temporary Password"
            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-200"
          >
            Login
          </button>
        </form>

        {/* FOOTER */}
        <p className="text-xs text-center text-gray-400 mt-6">
          Demo Password: <span className="font-semibold">weather@123</span>
        </p>
      </div>
    </div>
  );
}
