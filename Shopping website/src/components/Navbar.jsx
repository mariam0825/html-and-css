import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

function Navbar() {
  const [showPromo, setShowPromo] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const cartItems = useSelector((state) => state.cart.cartItems);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = search.trim();
    navigate(query ? `/?search=${encodeURIComponent(query)}` : "/");
    setMenuOpen(false);
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-white">
      {/* Top Announcement Bar */}
      {showPromo && !user && (
        <div className="bg-black text-white text-xs sm:text-sm py-2 px-4 relative flex items-center justify-center">
          <p className="text-center pr-6">
            Sign up and get 20% off to your first order.{" "}
            <Link to="/signup" className="underline font-medium">
              Sign Up Now
            </Link>
          </p>
          <button
            onClick={() => setShowPromo(false)}
            aria-label="Close announcement"
            className="absolute right-4 text-white/80 hover:text-white cursor-pointer text-base leading-none"
          >
            ×
          </button>
        </div>
      )}

      {/* Main Navbar */}
      <nav className="border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
          {/* Left: Hamburger + Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="md:hidden text-2xl leading-none cursor-pointer"
            >
              {menuOpen ? "×" : "☰"}
            </button>
            <Link
              to="/"
              className="text-2xl sm:text-3xl font-black tracking-tighter text-black"
            >
              SHOP.CO
            </Link>
          </div>

          {/* Center-left: Nav links (desktop) */}
          <div className="hidden md:flex items-center gap-6 text-sm text-black/80">
            <a href="/#new-arrivals" className="hover:text-black">
              Shop
            </a>
            <a href="/#top-selling" className="hover:text-black">
              On Sale
            </a>
            <a href="/#new-arrivals" className="hover:text-black">
              New Arrivals
            </a>
            <a href="/#brands" className="hover:text-black">
              Brands
            </a>
          </div>

          {/* Center-right: Pill Search Bar (desktop) */}
          <form
            onSubmit={handleSearch}
            className="hidden lg:flex items-center flex-1 max-w-md bg-[#F0F0F0] rounded-full px-4 py-2.5 gap-2"
          >
            <svg
              className="w-5 h-5 text-black/40 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for products..."
              className="bg-transparent text-sm w-full outline-none placeholder:text-black/40"
            />
          </form>

          {/* Right: Cart + User / Auth */}
          <div className="flex items-center gap-4">
            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="relative text-black hover:opacity-75"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-3 text-sm">
                <span className="hidden sm:inline font-medium">
                  Hi, {user.name.split(" ")[0]}
                </span>
                <button
                  onClick={() => dispatch(logout())}
                  className="border border-black/15 rounded-full px-4 py-1.5 hover:bg-black hover:text-white transition cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                aria-label="Log in"
                className="flex items-center gap-1.5 text-sm font-medium hover:opacity-75"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
                <span className="hidden sm:inline">Log In</span>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {menuOpen && (
          <div className="md:hidden border-t border-black/10 px-4 py-4 space-y-3 bg-white">
            <form
              onSubmit={handleSearch}
              className="flex items-center bg-[#F0F0F0] rounded-full px-4 py-2 gap-2"
            >
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for products..."
                className="bg-transparent text-sm w-full outline-none"
              />
            </form>
            <div className="flex flex-col gap-2 text-sm">
              <a href="/#new-arrivals" onClick={() => setMenuOpen(false)}>
                Shop
              </a>
              <a href="/#top-selling" onClick={() => setMenuOpen(false)}>
                On Sale
              </a>
              <a href="/#new-arrivals" onClick={() => setMenuOpen(false)}>
                New Arrivals
              </a>
              <a href="/#brands" onClick={() => setMenuOpen(false)}>
                Brands
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;