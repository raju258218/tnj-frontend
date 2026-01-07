import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const BusinessDetail = () => {
  const { listingId } = useParams();
  const [business, setBusiness] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/owner/${listingId}`)
      .then((res) => setBusiness(res.data))
      .catch(() => alert("Business not found"));
  }, [listingId]);

  if (!business) return <p>Loading...</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">{business.businessName}</h1>
      <p className="text-gray-600">{business.category}</p>

      <p className="mt-4">{business.description}</p>

      <p className="mt-2">📍 {business.address}</p>
      <p className="mt-2">📞 {business.phone}</p>

      <p className="mt-2">
        ⏰ {business.openingHours} - {business.closingHours}
      </p>
    </div>
  );
};

export default BusinessDetail;
