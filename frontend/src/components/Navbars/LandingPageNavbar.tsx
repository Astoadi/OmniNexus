import React, { useState } from "react";
import { Menu, X, LogOut, ArrowRight, UserCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import type { UserRoles } from "../../types/User";
import { useAuth } from "../../hooks/useAuth";

interface LandingNavBarProps {
  isLoggedIn: boolean;
  onLogout: () => void;
}

const LandingNavBar: React.FC<LandingNavBarProps> = ({
  isLoggedIn,
  onLogout,
}) => {
  const navigate = useNavigate();

  const { user } = useAuth();

  const handleRedirect = (userRole: UserRoles) => {
    switch (userRole) {
      case "admin":
        navigate("/admin/dashboard");
        break;
      case "mall_owner":
        navigate("/mall/dashboard");
        break;
      case "shop_owner":
        navigate("/shop/dashboard");
        break;
      default:
        navigate("/product/all"); // Customer default
    }
  };

  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md sticky top-0 z-[100] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Brand Identity */}
          <div className="flex items-center">
            <Link to="/" className="group flex items-center space-x-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center transform group-hover:rotate-6 transition-transform">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <span className="text-2xl font-black text-gray-900 tracking-tighter uppercase">
                Omni<span className="text-indigo-600">Nexus</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* <Link
              to="/product/all"
              className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Products
            </Link>
            <Link
              to="/malls"
              className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Partner Malls
            </Link> */}

            <div className="h-6 w-[1px] bg-gray-200 mx-2" />

            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <div
                  className="flex cursor-pointer items-center space-x-2 text-sm font-bold text-gray-900"
                >
                  <UserCircle onClick={()=>navigate("/profile")} size={20} className="text-indigo-600" />
                  <span onClick={() => handleRedirect(user?.role as UserRoles)}>
                    {user?.role !== "customer" ? "Dashboard" : "Products"}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-1 text-sm font-bold text-red-500 hover:text-red-600 transition-colors"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/auth"
                  className="bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-indigo-600 transition-all flex items-center group shadow-lg shadow-indigo-100"
                >
                  Get Started
                  <ArrowRight
                    size={16}
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-900 p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-6 space-y-6 shadow-2xl">
          {/* <div className="flex flex-col space-y-4">
            <Link
              to="/product/all"
              className="text-lg font-semibold text-gray-800"
            >
              Products
            </Link>
            <Link to="/malls" className="text-lg font-semibold text-gray-800">
              Partner Malls
            </Link>
          </div> */}
          <hr />
          <div className="flex flex-col space-y-4">
            {isLoggedIn ? (
              <>
                <div
                  className="flex cursor-pointer items-center space-x-2 text-sm font-bold text-gray-900"
                >
                  <UserCircle onClick={()=>navigate("/profile")} size={20} className="text-indigo-600" />
                  <span onClick={() => handleRedirect(user?.role as UserRoles)}>
                    {user?.role !== "customer" ? "Dashboard" : "Products"}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="text-left text-lg font-bold text-red-500"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link to="/auth" className="text-lg font-bold text-gray-800">
                  Login
                </Link>
                <Link
                  to="/auth"
                  className="w-full bg-indigo-600 text-white text-center py-3 rounded-xl font-bold"
                >
                  Create Free Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default LandingNavBar;
