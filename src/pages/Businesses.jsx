import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import BusinessServices from "../services/businessServices";
import { useNavigate } from "react-router-dom";

const Businesses = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const [businesses, setBusinesses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBusinesses();
  }, [category]);

  const fetchBusinesses = async () => {
    const res = await BusinessServices.getBusinesses(category);
    setBusinesses(res.data);
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6">

      {/* CATEGORY TITLE */}
      <h2 className="text-2xl font-bold mb-6">
        {category}
      </h2>

      {/* BUSINESS LIST */}
      {businesses.map((biz) => (
        <div
          key={biz._id}
          onClick={() => navigate(`/business/${biz.listingId}`)}
  className="bg-white p-4 mb-4 rounded shadow flex gap-4 cursor-pointer"
        >
          {/* IMAGE */}
          <img
            src={biz.images?.coverImage || "/placeholder.jpg"}
            className="w-32 h-28 rounded object-cover"
          />

          {/* DETAILS */}
          <div className="flex-1">
            <h3 className="text-lg font-bold">
              {biz.businessName}
            </h3>

            <p className="text-green-600 font-semibold">
              ⭐ {biz.rating || "4.0"}
            </p>

            <p className="text-sm text-gray-600">
              📍 {biz.address}
            </p>

            <p className="text-sm text-green-600">
              Opens at {biz.openingHours}
            </p>

            {/* ACTIONS */}
            <div className="mt-3 flex gap-3">
              <button className="bg-blue-600 text-white px-4 py-1 rounded">
                Enquiry Now
              </button>

              <a
                href={`https://www.google.com/maps?q=${biz.location?.lat},${biz.location?.lng}`}
                target="_blank"
                className="border px-4 py-1 rounded"
              >
                Get Direction
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Businesses;
