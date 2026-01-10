import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthServices from "../services/businessServices";

const LoginForm = ({ onSuccess }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await AuthServices.login({ email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      alert("Login successfully.");
      onSuccess();
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl flex overflow-hidden">

        <div className="hidden md:block md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            className="w-full h-full object-cover"
            alt="login"
          />
        </div>

        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-6">Login</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg"
              />
            </div>

            <div>
              <label className="text-sm">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg"
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-emerald-600 text-white py-3 rounded-lg"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="my-6 border-t" />

          <button className="w-full mb-3 py-3 border rounded-lg">
            Login with Facebook
          </button>

          <button className="w-full py-3 border rounded-lg">
            Login with Google
          </button>

          <p
            onClick={() => navigate("/register")}
            className="mt-4 text-sm text-emerald-600 cursor-pointer hover:underline"
          >
            Create an account
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
