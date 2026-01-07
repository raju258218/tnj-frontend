import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const categories = [
    "Restaurants",
    "Hotels",
    "Hospitals",
    "Electricians",
    "Shopping",
    "Beauty Parlour",
    "Schools",
    "Car Services",
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* 🔶 HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Find the Best Services Near You
        </h1>
        <p className="text-lg mb-10">
          Search Restaurants, Hotels, Services & More in Thanjavur
        </p>

        {/* 🔍 SEARCH BAR */}
        <div className="flex justify-center">
          <div className="bg-white rounded-lg flex w-3/4 md:w-1/2 overflow-hidden shadow-lg">
            <input
              type="text"
              placeholder="Search for services (eg: Restaurant, Plumber)"
              className="flex-1 px-4 py-3 text-black focus:outline-none"
            />
            <input
              type="text"
              placeholder="Location"
              className="w-40 px-4 py-3 text-black border-l focus:outline-none"
            />
            <button className="bg-yellow-400 px-6 font-semibold text-black">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* 🔶 POPULAR CATEGORIES */}
      <section className="py-14 px-8">
        <h2 className="text-2xl font-bold mb-8 text-center">
          Popular Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() => navigate(`/businesses?category=${cat}`)}
              className="bg-white p-6 rounded-xl shadow hover:shadow-xl cursor-pointer text-center transition"
            >
              <p className="font-semibold text-gray-800">{cat}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🔶 TRENDING BUSINESSES */}
      <section className="py-14 px-8 bg-white">
        <h2 className="text-2xl font-bold mb-8 text-center">
          Trending Near You
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="border rounded-xl p-4 hover:shadow-lg transition"
            >
              <div className="h-40 bg-gray-200 rounded mb-4"></div>
              <h3 className="font-semibold text-lg">Business Name</h3>
              <p className="text-sm text-gray-500">
                Category • Thanjavur
              </p>
              <button className="mt-3 text-blue-600 font-medium">
                View Details →
              </button>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
