import {
  Building2,
  CirclePlus,
  Menu,
  Search,
  User,
  X,
  Loader2,
  GitPullRequest,
} from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDebounce } from "../../hooks/useDebounce"; // Adjust path
import { useSearchMallQuery } from "../../redux/Mall/mallApi"; // Adjust to your RTK API path

const MallNavBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Debounce the search query (500ms delay)
  const debouncedSearch = useDebounce(searchQuery, 500);

  // RTK Query call - only runs when debouncedSearch has a value
  const { data, isFetching } = useSearchMallQuery(debouncedSearch, {
    skip: debouncedSearch.length < 2, // Don't search for just 1 character
  });

  const malls = data?.data || [];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: "My Malls", path: "/mall/myMalls", icon: <Building2 size={18} /> },
    {
      name: "Create Mall",
      path: "/mall/create",
      icon: <CirclePlus size={18} />,
    },
    {
      name: "Shop Requests",
      path: "/mall/pendingRequest",
      icon: <GitPullRequest />,
    },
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

          {/* Search Section */}
          <div
            className="hidden md:flex flex-1 justify-center px-8 relative"
            ref={dropdownRef}
          >
            <div className="w-full max-w-lg relative">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for malls..."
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
                {isFetching && (
                  <Loader2
                    className="absolute right-3 top-2.5 text-indigo-500 animate-spin"
                    size={18}
                  />
                )}
              </div>

              {/* Search Results Dropdown */}
              {showDropdown && debouncedSearch.length >= 1 && (
                <div className="absolute mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-xl z-[60] overflow-hidden">
                  {malls.length > 0 ? (
                    <div className="py-2">
                      {malls.slice(0, 5).map((mall) => (
                        <button
                          key={mall.id}
                          onClick={() => {
                            navigate(`/malls/${mall.id}`);
                            setShowDropdown(false);
                            setSearchQuery("");
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-indigo-50 flex items-center space-x-3 transition-colors"
                        >
                          <Building2 size={16} className="text-gray-400" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {mall.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {mall.location || "Mall"}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    !isFetching && (
                      <div className="p-4 text-center text-sm text-gray-500">
                        No malls found for "{debouncedSearch}"
                      </div>
                    )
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

      {/* Mobile Menu Logic (Omitted for brevity, but similar dropdown can be added there) */}
    </nav>
  );
};

export default MallNavBar;
