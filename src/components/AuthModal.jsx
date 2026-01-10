import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

const AuthModal = ({ onClose }) => {
  const [tab, setTab] = useState("login");

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md p-6 rounded relative">

        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-xl"
        >
          ✕
        </button>

        {/* Tabs */}
        <div className="flex gap-6 mb-4 border-b">
          <button
            onClick={() => setTab("login")}
            className={`pb-2 ${
              tab === "login"
                ? "border-b-2 border-emerald-600 font-semibold"
                : "text-gray-500"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => setTab("register")}
            className={`pb-2 ${
              tab === "register"
                ? "border-b-2 border-emerald-600 font-semibold"
                : "text-gray-500"
            }`}
          >
            Register
          </button>
        </div>

        {tab === "login" && <LoginForm onSuccess={onClose} />}
        {tab === "register" && <RegisterForm onSuccess={onClose} />}
      </div>
    </div>
  );
};

export default AuthModal;
