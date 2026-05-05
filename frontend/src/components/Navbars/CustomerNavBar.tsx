import {
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
  Warehouse,
  Store,
  Package,
  X,
  Loader2,
} from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDebounce } from "../../hooks/useDebounce"; // Ensure this hook exists
import { useSearchMallQuery } from "../../redux/Mall/mallApi";
import { useSearchShopQuery } from "../../redux/Shop/shopApi";
import { useSearchProductQuery } from "../../redux/Product/productApi";
// Adjust to your actual RTK API paths

const CustomerNavBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const debouncedSearch = useDebounce(searchQuery, 500);
  const shouldSearch = debouncedSearch.length >= 2;

  // Fire all three searches
  const { data: mallData, isFetching: fetchingMalls } = useSearchMallQuery(
    debouncedSearch,
    { skip: !shouldSearch },
  );
  const { data: shopData, isFetching: fetchingShops } = useSearchShopQuery(
    debouncedSearch,
    { skip: !shouldSearch },
  );
  const { data: productData, isFetching: fetchingProducts } =
    useSearchProductQuery(debouncedSearch, { skip: !shouldSearch });

  const isAnyFetching = fetchingMalls || fetchingShops || fetchingProducts;

  // Handle Click Outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      )
        setShowDropdown(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const navLinks = [
    { name: "Explore Malls", path: "/malls", icon: <Warehouse size={18} /> },
    { name: "My Cart", path: "/myCart", icon: <ShoppingCart size={18} /> },
    { name: "My Orders", path: "/my-orders", icon: <ShoppingBag size={18} /> },
  ];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="text-2xl font-bold text-indigo-600 tracking-tight"
            >
              OMNI<span className="text-gray-900 font-extrabold">NEXUS</span>
            </Link>
          </div>

          {/* Triple Search Bar */}
          <div
            className="hidden md:flex flex-1 justify-center px-8 relative"
            ref={dropdownRef}
          >
            <div className="w-full max-w-lg relative">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search malls, shops, or products..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-full py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowDropdown(true);
                  }}
                  onFocus={() => setShowDropdown(true)}
                />
                <Search
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={18}
                />
                {isAnyFetching && (
                  <Loader2
                    className="absolute right-3 top-2.5 text-indigo-500 animate-spin"
                    size={18}
                  />
                )}
              </div>

              {/* Combined Results Dropdown */}
              {showDropdown && shouldSearch && (
                <div className="absolute mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-xl z-[60] max-h-[400px] overflow-y-auto">
                  {/* 1. Use !fetching flags to hide stale data while loading new results */}

                  {/* Mall Results */}
                  {/* Mall Results */}
                  {!fetchingMalls &&
                    mallData?.data?.slice(0, 2).map((mall) => (
                      <SearchItem
                        key={mall.id}
                        title={mall.name}
                        subtitle="Mall"
                        image={mall.imageUrl} // Assuming 'image' exists in your Mall model
                        icon={<Warehouse size={16} />}
                        onClick={() => {
                          setShowDropdown(false);
                          setSearchQuery("");
                          navigate(`/malls/${mall.id}`);
                        }}
                      />
                    ))}

                  {/* Shop Results */}
                  {!fetchingShops &&
                    shopData?.data?.slice(0, 2).map((shop) => (
                      <SearchItem
                        key={shop.shopId}
                        title={shop.shopName}
                        subtitle="Shop"
                        image={shop.shopImage} // Assuming 'logo' exists in your Shop model
                        icon={<Store size={16} />}
                        onClick={() => {
                          setShowDropdown(false);
                          setSearchQuery("");
                          navigate(`/customer/${shop.shopId}`);
                        }}
                      />
                    ))}

                  {/* Product Results */}
                  {!fetchingProducts &&
                    productData?.data?.slice(0, 3).map((product) => (
                      <SearchItem
                        key={product.id}
                        title={product.name}
                        subtitle={`In ${product.category || "Product"}`}
                        image={product.imageUrl}
                        icon={<Package size={16} />}
                        onClick={() => {
                          setShowDropdown(false);
                          setSearchQuery("");
                          navigate(`/product/${product.id}`);
                        }}
                      />
                    ))}

                  {/* Only show "No results found" if NOT fetching and all arrays are empty */}
                  {!isAnyFetching &&
                    !mallData?.data?.length &&
                    !shopData?.data?.length &&
                    !productData?.data?.length && (
                      <div className="p-4 text-center text-sm text-gray-500">
                        No results found for "{debouncedSearch}"
                      </div>
                    )}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="flex items-center space-x-1 text-gray-600 hover:text-indigo-600 font-medium transition-colors"
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            ))}
            <Link
              to="/profile"
              className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-indigo-100 hover:text-indigo-600 transition-all"
            >
              <User size={20} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Small Helper Component for Search Rows
interface SearchItemProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  image?: string;
  onClick: () => void;
}

const SearchItem = ({
  title,
  subtitle,
  icon,
  image,
  onClick,
}: SearchItemProps) => (
  <button
    onClick={onClick}
    className="w-full text-left px-4 py-3 hover:bg-indigo-50 flex items-center space-x-3 border-b border-gray-50 last:border-0 transition-colors"
  >
    {/* Image/Icon Container */}
    <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border border-gray-100 flex items-center justify-center bg-gray-50">
      {image ? (
        <img src={image} alt={title} className="w-full h-full object-cover" />
      ) : (
        <div className="text-gray-400">{icon}</div>
      )}
    </div>

    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-gray-900 truncate">{title}</p>
      <p className="text-xs text-indigo-500 font-medium">{subtitle}</p>
    </div>
  </button>
);

export default CustomerNavBar;
