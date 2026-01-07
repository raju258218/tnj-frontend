import React, { useState } from "react";
import BusinessServices from "../services/businessServices";

const CreateBusinessModal = ({ onClose }) => {
  const [form, setForm] = useState({
    businessName: "",
    email: "",
    phone: "",
    description: "",
    category: "",
    subCategory: "",
    address: "",
    lat: "",
    lng: "",
    openingHours: "",
    closingHours: "",
    website: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await BusinessServices.createBusiness(form);
      alert("Business created! Waiting for admin approval");
      onClose(); // 👈 close modal
    } catch (err) {
      alert("Create failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      
      {/* MODAL BOX */}
      <div className="bg-white w-full max-w-xl p-6 rounded relative">

        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-xl"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">List Your Business</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

  <input name="businessName" placeholder="Business Name"
    onChange={handleChange} className="input" />

  <input name="email" placeholder="Email"
    onChange={handleChange} className="input" />

  <input name="phone" placeholder="Phone"
    onChange={handleChange} className="input" />

  <input name="category" placeholder="Category"
    onChange={handleChange} className="input" />

  <textarea name="description" placeholder="About Business"
    onChange={handleChange} className="input col-span-2" />

  <input name="address" placeholder="Address"
    onChange={handleChange} className="input col-span-2" />

  <input name="openingHours" placeholder="Opening Time"
    onChange={handleChange} className="input" />

  <input name="closingHours" placeholder="Closing Time"
    onChange={handleChange} className="input" />

  <button
    type="submit"
    className="col-span-2 bg-emerald-600 text-white py-2 rounded"
  >
    Submit Business
  </button>

</form>

      </div>
    </div>
  );
};

export default CreateBusinessModal;
