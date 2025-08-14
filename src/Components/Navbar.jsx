import React, { use, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const Navbar = () => {
  const { user, signOutUser } = use(AuthContext);

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        toast.success("Signed out successfully");
      })
      .catch((error) => console.error(error));
  };

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/allData", label: "Browse Listing" },
    { to: user ? "/mylistings" : "/login", label: "My Listings" },
    { to: user ? "/addfindromate" : "/login", label: "Add to Find Roommate" },
  ];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="navbar border-b fixed top-0 z-10 bg-base-100 border-gray-300 shadow mx-auto px-4 md:px-8 lg:px-12 xl-16"
    >
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            {navItems.map((item, idx) => (
              <li key={idx}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-3 py-1 rounded shadow"
                      : "text-base-content px-3 py-1 hover:text-purple-600"
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 rounded-full mr-2">
          <img
            className="w-8 h-8"
            src="https://i.ibb.co/S7cdW84H/download-6.png"
            alt=""
          />
        </div>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 ">
          {navItems.map((item, idx) => (
            <li className="mx-1" key={idx}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  isActive
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-3 py-1 rounded shadow"
                    : "text-base-content px-3 py-1 hover:text-purple-600"
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="ml-auto">
        <button onClick={toggleTheme} className="btn btn-sm">
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>

      <Link to={"/login"} className="navbar-end">
        {user ? (
          <>
            <div
              className="tooltip tooltip-left"
              data-tip={user.displayName || user.email}
            >
              <motion.img
                whileHover={{ scale: 1.1 }}
                src={user?.photoURL && user.photoURL.trim() !== "" ? user.photoURL : "https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"}
                alt="profile"
                className="w-10 h-10 rounded-full border-2 border-primary cursor-pointer"
              />
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleSignOut}
              className="btn btn-primary text-white font-bold ml-2"
            >
              LogOut
            </motion.button>
          </>
        ) : (
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="btn btn-outline btn-success"
          >
            Login
          </motion.button>
        )}
      </Link>
    </motion.div>
  );
};

export default Navbar;
