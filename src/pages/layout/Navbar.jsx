import { useState, useEffect } from "react";
import NavbarMenu from "../../component/navbar/NavbarMenu";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Logo from "../../assets/logo.png";
import Logo1 from "../../assets/logo2.png";
import { useSelector, useDispatch } from "react-redux";
import { setSearchText } from "../../feature/order/fetchOrder";
import { FaRegHeart } from "react-icons/fa";
import { useContext } from "react";
import { MdOutlineLightMode } from "react-icons/md";

import { FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from "../../context/Theme";
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const searchText = useSelector((state) => state.products.searchText);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const wishlistCount = useSelector(
    (state) => state.wishlist.wishlistItems.length,
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/products") {
      dispatch(setSearchText(""));
    }
  }, [location.pathname, dispatch]);

  return (
    <nav className="relative z-50 bg-white dark:bg-[#18181C] border-b border-gray-200 dark:border-gray-600 shadow-sm transition-colors duration-300">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-2 lg:px-5 xl:px-28 py-4 gap-2">
        <Link to="/" className="shrink-0 ">
          <img
            src={Logo}
            alt="Company Logo"
            className="w-35 sm:w-32 md:w-40 object-contain dark:hidden"
          />
          <img
            src={Logo1}
            alt="Company Logo"
            className="w-35 sm:w-32 md:w-40 object-contain hidden dark:block"
          />
        </Link>

        <div className="flex-1 md:hidden ">
          <div className="w-full flex items-center border border-gray-300 dark:border-gray-600 px-4 rounded-full focus-within:border-indigo-500 transition">
            <input
              type="search"
              placeholder="Search products"
              className="py-2 w-full bg-transparent outline-none text-sm text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-white"
              value={searchText}
              onChange={(e) => dispatch(setSearchText(e.target.value))}
              onKeyDown={(e) => e.key === "Enter" && navigate("/products")}
            />
          </div>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden shrink-0"
          aria-label="Menu"
        >
          <svg width="24" height="18" viewBox="0 0 21 15" fill="none">
            <rect width="21" height="2" rx="1" fill="#426287" />
            <rect y="6" width="21" height="2" rx="1" fill="#426287" />
            <rect y="12" width="21" height="2" rx="1" fill="#426287" />
          </svg>
        </button>

        <div className="hidden md:flex items-center gap-6 flex-1 justify-end w-full lg:px-4">
          <NavbarMenu />

          <div className="flex-1 flex justify-center  ">
            <div className="w-full max-w-sm lg:max-w-md flex  items-center border border-gray-300 dark:border-gray-600 px-4 rounded-full focus-within:border-indigo-500 transition">
              <input
                type="search"
                placeholder="Search products"
                className="py-2 w-full bg-transparent outline-none text-sm text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-white"
                value={searchText}
                onChange={(e) => dispatch(setSearchText(e.target.value))}
                onKeyDown={(e) => e.key === "Enter" && navigate("/products")}
              />
            </div>
          </div>

          <Link to="/wishlist">
            <span className="relative cursor-pointer">
              <FaRegHeart size={20} className="text-gray-800 dark:text-white" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                {wishlistCount}
              </span>
            </span>
          </Link>

          <Link to="/addtocart" className="relative">
            <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
              <path
                d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0"
                stroke="currentColor"
                className="text-indigo-600 dark:text-white"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-4 h-4 flex items-center justify-center rounded-full">
              {totalQuantity}
            </span>
          </Link>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white transition"
          >
            {darkMode ? <MdOutlineLightMode size={16} /> : <FaMoon size={16} />}
          </button>

          <button
            onClick={() => navigate("/login")}
            className="hidden md:block px-5 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full text-sm"
          >
            Login
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-900 shadow-lg px-6 py-6 flex flex-col gap-4 z-50 transition-colors duration-300">
          <NavbarMenu mobile />
          <Link
            to="/wishlist"
            className="text-gray-600 dark:text-white font-semibold"
          >
            Wishlist
          </Link>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-2 text-gray-700 dark:text-gray-200"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
          <button className="mt-2 px-6 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full text-sm">
            Login
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
