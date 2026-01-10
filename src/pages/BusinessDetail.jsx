import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BusinessServices from "../services/businessServices";

const BusinessDetail = () => {
  const { listingId } = useParams();
  const [biz, setBiz] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    fetchBusiness();
  }, []);

  const fetchBusiness = async () => {
    const res = await BusinessServices.getBusinessById(listingId);
    setBiz(res.data);
  };

  if (!biz) return <p className="p-6">Loading...</p>;
  const isBusinessOpen = () => {
  if (!biz.openingHours || !biz.closingHours) return false;

  const now = new Date();

  const open = new Date();
  const close = new Date();

  // "9:00 AM" → Date
  open.setHours(
    new Date(`1970-01-01 ${biz.openingHours}`).getHours(),
    new Date(`1970-01-01 ${biz.openingHours}`).getMinutes()
  );

  close.setHours(
    new Date(`1970-01-01 ${biz.closingHours}`).getHours(),
    new Date(`1970-01-01 ${biz.closingHours}`).getMinutes()
  );

  return now >= open && now <= close;
};


  return (
    <div className="bg-gray-100 min-h-screen">

      {/* 🔶 IMAGE GALLERY */}
      <div className="grid grid-cols-4 gap-2 p-4 bg-white">
        {biz.images?.gallery?.length > 0 ? (
          biz.images.gallery.map((img, i) => (
            <img
              key={i}
              src={img}
              className="h-40 w-full object-cover rounded"
            />
          ))
        ) : (
          <div className="col-span-4 text-center text-gray-500">
            No images uploaded
          </div>
        )}
      </div>

      {/* 🔶 BASIC INFO */}
      <div className="p-6 bg-white mt-4">
        <h1 className="text-2xl font-bold">{biz.businessName}</h1>
        {/* OPEN / CLOSED BADGE */}
<span
  className={`inline-block mt-2 px-3 py-1 text-sm rounded-full font-semibold ${
    isBusinessOpen()
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700"
  }`}
>
  {isBusinessOpen() ? "OPEN NOW" : "CLOSED"}
</span>
<p className="text-sm text-gray-500 mt-1">
  {isBusinessOpen()
    ? `Open until ${biz.closingHours}`
    : `Opens at ${biz.openingHours}`}
</p>


        <p className="text-green-600 font-semibold mt-1">
          ⭐ {biz.rating || "4.5"}
        </p>

        <p className="text-gray-600 mt-2">
          📍 {biz.address}
        </p>

        <p className="text-green-600 mt-1">
          Opens at {biz.openingHours}
        </p>

        {/* ACTION BUTTONS */}
        <div className="flex gap-4 mt-4 flex-wrap">
          <a
            href={`tel:${biz.phone}`}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Call
          </a>

          <a
            href={`https://wa.me/91${biz.phone}`}
            target="_blank"
            className="border px-4 py-2 rounded"
          >
            WhatsApp
          </a>

          <a
            href={`https://www.google.com/maps?q=${biz.location?.lat},${biz.location?.lng}`}
            target="_blank"
            className="border px-4 py-2 rounded"
          >
            Get Directions
          </a>
        </div>
      </div>

      {/* 🔶 TABS HEADER */}
      <div className="bg-white mt-4 border-b">
        <div className="flex gap-8 px-6">
          <button
            onClick={() => setActiveTab("overview")}
            className={`py-3 font-medium ${
              activeTab === "overview"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
          >
            Overview
          </button>

          <button
            onClick={() => setActiveTab("photos")}
            className={`py-3 font-medium ${
              activeTab === "photos"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
          >
            Photos
          </button>

          <button
            onClick={() => setActiveTab("reviews")}
            className={`py-3 font-medium ${
              activeTab === "reviews"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
          >
            Reviews
          </button>
        </div>
      </div>

      {/* 🔶 TAB CONTENT */}
      <div className="bg-white p-6 mt-2">

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div>
            <h3 className="font-semibold mb-2">About</h3>
            <p className="text-gray-700">
              {biz.description || "No description available"}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <p><b>Category:</b> {biz.category}</p>
              <p><b>Phone:</b> {biz.phone}</p>
              <p><b>Opening Time:</b> {biz.openingHours}</p>
              <p><b>Closing Time:</b> {biz.closingHours}</p>
            </div>
          </div>
        )}

        {/* PHOTOS */}
        {activeTab === "photos" && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {biz.images?.gallery?.length > 0 ? (
              biz.images.gallery.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="h-40 w-full object-cover rounded"
                />
              ))
            ) : (
              <p>No photos uploaded</p>
            )}
          </div>
        )}

        {/* REVIEWS */}
        {activeTab === "reviews" && (
          <div>
            <p className="text-gray-600">
              ⭐ Reviews feature coming soon
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusinessDetail;
