import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, User } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username || !password) {
      return toast.error("Enter credentials");
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5050/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (data.token) {
        localStorage.setItem("token", data.token);
        toast.success("Welcome back 🚀");
        navigate("/admin");
      } else {
        toast.error("Invalid credentials");
      }
    } catch (err) {
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#020617] flex items-center justify-center text-white">

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl w-[380px] shadow-xl"
      >

        {/* TITLE */}
        <h1 className="text-2xl font-semibold mb-6 text-center">
          Admin Login
        </h1>

        {/* USERNAME */}
        <div className="flex items-center bg-white/10 px-3 py-2 rounded mb-4">
          <User size={16} className="text-gray-400" />
          <input
            placeholder="Username"
            className="bg-transparent ml-2 outline-none w-full"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        {/* PASSWORD */}
        <div className="flex items-center bg-white/10 px-3 py-2 rounded mb-6">
          <Lock size={16} className="text-gray-400" />
          <input
            type="password"
            placeholder="Password"
            className="bg-transparent ml-2 outline-none w-full"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* BUTTON */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-orange-500 py-2 rounded-lg font-medium flex justify-center items-center"
        >
          {loading ? "Logging in..." : "Login"}
        </motion.button>

      </motion.div>
    </div>
  );
};

export default Login;