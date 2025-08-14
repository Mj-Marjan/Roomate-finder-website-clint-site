import { useState } from "react";
import { Heart } from "lucide-react";
import { Link } from "react-router";

const RoommateCard = ({ person }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="relative group transition-transform hover:scale-105 duration-300 ease-in-out">
      <div className="bg-gradient-to-br from-[#f8f4ff] via-[#efeaff] to-[#f6eaff] rounded-2xl shadow-lg p-6 border border-[#e4d4ff] backdrop-blur-md transition-all transform hover:rotate-[1deg] hover:shadow-purple-200">
        {/* Like Button */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-4 right-4 z-10 text-pink-500 hover:scale-125 transition-all"
        >
          <Heart fill={liked ? "#ff4da6" : "none"} color="#ff4da6" />
        </button>

        {/* Content */}
        <div className="space-y-2">
          <h2
            style={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
            className="text-xl font-extrabold text-[#4a0079]"
          >
            {person.title}
          </h2>
          <p
            style={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
            className="text-sm text-gray-600 italic font-medium"
          >
            {person.location}
          </p>

          {/* Room & Rent Info */}
          <div className="mt-4 grid grid-cols-2 text-sm text-gray-800 gap-2">
            <p>
              <span className="font-semibold">Rent:</span> ${person.rentAmount}
            </p>
            <p>
              <span className="font-semibold">Room Type:</span>{" "}
              {person.roomType}
            </p>
            <p>
              <span className="font-semibold">Availability:</span>{" "}
              {person.availability}
            </p>
            <p
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              <span className="font-semibold">Contact:</span>{" "}
              {person.contactInfo}
            </p>
          </div>

          {/* Lifestyle Tags */}
          {person.lifestyle && (
            <div
              className="mt-3 flex flex-wrap gap-2"
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {Array.isArray(person.lifestyle) ? (
                person.lifestyle.slice(0, 3).map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-[#d6b3ff] via-[#e4b3ff] to-[#d3cfff] text-[#4a0079] font-medium shadow-sm"
                  >
                    {item}
                  </span>
                ))
              ) : (
                <span className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-[#d6b3ff] via-[#e4b3ff] to-[#d3cfff] text-[#4a0079] font-medium shadow-sm">
                  {person.lifestyle}
                </span>
              )}
            </div>
          )}

          {/* See More Button */}
          <div className="mt-6 text-center">
            <Link
              to={`/details/${person._id}`}
              className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#6366f1] text-white font-semibold shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 ease-in-out"
            >
              See More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoommateCard;
