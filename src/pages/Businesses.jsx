import React, { useEffect, useState } from "react";
import { useSearchParams,useNavigate } from "react-router-dom";
import BusinessServices from "../services/businessServices";

const Businesses = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const category = searchParams.get("category");
  const [businesses, setBusinesses] = useState([]);

  useEffect(() => {
    fetchBusinesses();
  }, [category]);

  const fetchBusinesses = async () => {
    try {
      const res = await BusinessServices.getBusinesses(category);
      setBusinesses(res.data);
    } catch (err) {
      console.log("API ERROR", err);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">
        {category || "All Businesses"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {businesses.map((biz) => (
          <div
            key={biz._id}
            onClick={() => navigate(`/business/${biz.listingId}`)} // 👈 HERE
            className="bg-white p-4 rounded shadow cursor-pointer"
          >
           
            <h3 className="font-semibold">{biz.businessName}</h3>
            <p className="text-sm text-gray-500">{biz.category}</p>
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default Businesses;
