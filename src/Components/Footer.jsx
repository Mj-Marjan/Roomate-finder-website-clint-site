import React from "react";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <div className="bg-gradient-to-t from-purple-100 to-purple-200 dark:from-gray-900 dark:to-gray-800 shadow-inner shadow-purple-300 dark:shadow-gray-900">
      <footer className="footer sm:footer-horizontal text-base-content p-10 w-11/12 mx-auto  dark:text-gray-300">
        <aside>
          <div className="flex items-center mb-4">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-full shadow-lg animate-pulse">
              <img
                className="w-8 h-8"
                src="https://i.ibb.co/S7cdW84H/download-6.png"
                alt=""
              />
            </div>
            <span className="text-xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent ml-2 drop-shadow-md">
              ROOMATE-FINDER
            </span>
          </div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            About Us
            <br />
            Careers
          </p>
        </aside>
        <nav>
          <h2 className="text-xl font-bold mb-2">Legal</h2>
          <ul>
            <li>
              <Link
                to={"/terms"}
                className="hover:underline font-bold hover:text-blue-600 dark:hover:text-blue-400 transition duration-200"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                to={"/privacy"}
                className="hover:underline font-bold hover:text-blue-600 dark:hover:text-blue-400 transition duration-200"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </nav>
        <nav>
          <h2 className="text-xl font-bold mb-2">Developers</h2>
          <ul>
            <li>
              <a className="font-medium hover:text-purple-600 dark:hover:text-purple-400 transition duration-200">
                API Docs
              </a>
            </li>
            <li>
              <Link
                to={"/devloper"}
                className="hover:underline font-bold hover:text-blue-600 dark:hover:text-blue-400 transition duration-200"
              >
                Developer Resources
              </Link>
            </li>
          </ul>
        </nav>
        <nav>
          <h2 className="text-xl font-bold mb-2">Follow Us</h2>
          <div className="flex gap-4 mt-2">
            <Link
              to="https://www.facebook.com/"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition transform hover:scale-110"
            >
              <FaFacebook size={24} />
            </Link>
            <Link
              to="https://twitter.com/"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition transform hover:scale-110"
            >
              <FaTwitter size={24} />
            </Link>
            <Link
              to="https://www.linkedin.com/"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition transform hover:scale-110"
            >
              <FaLinkedin size={24} />
            </Link>
          </div>
        </nav>
      </footer>
      <div className="text-center mt-4 pb-10 text-sm text-gray-500 dark:text-gray-500">
        © 2025 Apps Store. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
