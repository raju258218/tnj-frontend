import { useState } from "react";
import AuthServices from "../services/businessServices";

const RegisterForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await AuthServices.registerOwner(form);
    alert("Registered successfully. Login now.");
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        placeholder="Name"
        className="input"
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />
      <input
        placeholder="Email"
        className="input"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />
      <input
        type="password"
        placeholder="Password"
        className="input"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />
      <button className="w-full bg-emerald-600 text-white py-2 rounded">
        Register
      </button>
    </form>
  );
};

export default RegisterForm;
