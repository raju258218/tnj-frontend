import React,{ useState } from "react";
import { Link } from "react-router-dom";
import CreateBusinessModal from "./CreateBusinessModal"
import AuthModal from "./AuthModal";

const Header = () => {
  const [showBusinessModal, setShowBusinessModal] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  return (
    <>
    <header className="h-20 shadow-md bg-white flex items-center justify-between px-8">
      
      {/* LEFT : LOGO / TITLE */}
      <h1 className="text-2xl font-bold text-emerald-600">
        Thanjavur Directory
      </h1>

      {/* CENTER : MENU */}
      <nav className="flex gap-6 text-gray-700 font-medium">
        <Link to="/" className="hover:text-emerald-600">
          Home
        </Link>
        <Link to="/businesses" className="hover:text-emerald-600">
          Businesses
        </Link>
        <button
            onClick={() => setShowBusinessModal(true)}
            className="hover:text-emerald-600"
          >
            List Your Business
          </button>
      </nav>

      {/* RIGHT : AUTH */}
      <button
  onClick={() => setShowAuth(true)}
  className="px-4 py-2 border border-emerald-600 text-emerald-600 rounded"
>
  Login / Register
</button>
{showAuth && <AuthModal onClose={() => setShowAuth(false)} />}

    </header>
    {showBusinessModal && (
        <CreateBusinessModal
          onClose={() => setShowBusinessModal(false)}
        />
      )}
    </>
  );
};

export default Header;

