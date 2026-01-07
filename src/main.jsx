import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import Home from "./pages/Home";
import Businesses from "./pages/Businesses";
import BusinessDetail from "./pages/BusinessDetail";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>

      {/* LAYOUT */}
      <Route path="/" element={<App />}>

        {/* PAGES */}
        <Route index element={<Home />} />
        <Route path="businesses" element={<Businesses />} />
        <Route path="/business/:listingId" element={<BusinessDetail />} />

      </Route>

    </Routes>
  </BrowserRouter>
);

