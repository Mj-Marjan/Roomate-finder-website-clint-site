import { useLoaderData } from "react-router";
import { use, useState } from "react";
import {
  FaMapMarkerAlt,
  FaDollarSign,
  FaUser,
  FaHeart,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import { AuthContext } from "../../Context/AuthContext";

const DetailsMap = () => {
  const personData = useLoaderData();
  const { user } = use(AuthContext);
  const {
    title,
    location,
    rentAmount,
    roomType,
    lifestylePreferences,
    description,
    availability,
    lifestyle,
    contactInfo,
    userEmail,
  } = personData;

  const [likes, setLikes] = useState(0);
  const [showContact, setShowContact] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const isOwnPost = user?.email === userEmail;

  const handleLike = () => {
    if (!isOwnPost) {
      setLikes(likes + 1);
      setShowContact(true);
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center px-4 py-10 transition-all duration-300 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 to-gray-800 text-white"
          : "bg-gradient-to-br from-purple-200 to-blue-300 text-gray-800"
      }`}
    >
      <div className="w-full max-w-md">
        {/* Theme Toggle */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-black/20 dark:bg-white/10 hover:scale-110 transition-all"
          >
            {darkMode ? (
              <FaSun className="text-yellow-300" />
            ) : (
              <FaMoon className="text-white" />
            )}
          </button>
        </div>

        {/* Like Count */}
        <div className="flex items-center justify-center mb-4 bg-white/30 dark:bg-black/30 backdrop-blur-sm rounded-full px-4 py-2 shadow">
          <span className="font-semibold text-lg mr-2">
            {likes} people interested in
          </span>
          <span className="text-xl">🧑‍💼</span>
        </div>

        {/* Details Card */}
        <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-lg rounded-3xl shadow-2xl p-6">
          <h2 className="text-2xl font-bold mb-4 text-center">{title}</h2>
          <div className="flex justify-center font-bold text-xl">
            <span
              className={
                availability === "available" ? "text-green-500" : "text-red-500"
              }
            >
              {availability === "available" ? "Available" : "Not Available"}
            </span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt /> {location}
            </div>
            <div className="flex items-center gap-2">
              <FaDollarSign /> ${rentAmount} / month
            </div>
            <div className="flex items-center gap-2">
              <FaUser /> {roomType}
            </div>
            {lifestyle && (
              <div
                className="mt-3 flex flex-wrap gap-2"
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {Array.isArray(lifestyle) ? (
                  lifestyle.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-[#d6b3ff] via-[#e4b3ff] to-[#d3cfff] text-[#4a0079] font-medium shadow-sm"
                    >
                      {item}
                    </span>
                  ))
                ) : (
                  <span className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-[#d6b3ff] via-[#e4b3ff] to-[#d3cfff] text-[#4a0079] font-medium shadow-sm">
                    {lifestyle}
                  </span>
                )}
              </div>
            )}
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
              <FaHeart /> {lifestylePreferences}
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{description}</p>

          {/* Like Button */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleLike}
              disabled={isOwnPost}
              className={`${
                isOwnPost
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600"
              } text-white px-6 py-2 rounded-full shadow-lg flex items-center gap-2 transition-all`}
            >
              <FaHeart /> {isOwnPost ? "You can’t like your own post" : "Like"}
            </button>
          </div>

          {/* Contact Info */}
          {showContact && (
            <p className="mt-4 text-center text-lg font-semibold">
              📞 {contactInfo}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailsMap;
