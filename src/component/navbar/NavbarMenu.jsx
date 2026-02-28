import "../../style/sidebar.css";
// import { NavLink, Link, useMatch } from "react-router-dom";
import { NavLink, Link } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { selectUniqueCategory } from "../../selectors/GlobalSelector";
// import { useState } from "react";

// const NavbarMenu = ({ mobile }) => {
const NavbarMenu = () => {
  // const productMatch = useMatch("/product/category/:category");
  // const data = useSelector(selectUniqueCategory);
  // const [openCategory, setOpenCategory] = useState(false);

  return (
    <ul className="flex flex-col md:flex-row gap-4 justify-between">
      <li>
        <NavLink to="/" end className="nav-link text-gray-800 dark:text-white">
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/products"
          className="nav-link text-gray-800 dark:text-white"
        >
          Products
        </NavLink>
      </li>

      {/* Categories */}
      {/* <li className="relative group">
        <span
          onClick={() => mobile && setOpenCategory(!openCategory)}
          className={`nav-link cursor-pointer  ${
            productMatch ? "nav-link-active" : ""
          }`}
        >
          Categories
        </span>

        {!mobile && (
          <div
            className="absolute left-0 top-full mt-2
      hidden group-hover:block
      bg-white shadow-lg rounded-md z-50 min-w-50"
          >
            {data.map((item) => (
              <Link
                key={item.name}
                to={`/product/category/${item.name}`}
                // to={`/product/category?category=${item.name}`}
                className="block px-4 py-2 capitalize hover:bg-gray-100"
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}

        {mobile && openCategory && (
          <div className="mt-2 bg-gray-50 rounded-md">
            {data.map((item) => (
              <Link
                key={item.name}
                to={`/product/category/${item.name}`}
                className="block px-4 py-2 capitalize hover:bg-gray-100"
                onClick={() => setOpenCategory(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </li> */}

      <li>
        <Link to="/orders" className="nav-link text-gray-800 dark:text-white">
          Orders
        </Link>
      </li>
    </ul>
  );
};

export default NavbarMenu;
