import React from "react";
import { FaEye } from "react-icons/fa";
import { Link } from "react-router";

const BrowseListing = ({ person }) => {
  return (
    <div className="overflow-x-auto p-6 bg-gradient-to-br from-purple-100 via-white to-purple-200 rounded-2xl shadow-2xl backdrop-blur-sm  my-10">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-white/60 backdrop-blur-md rounded-lg shadow-md">
          <tr>
            <th className="px-6 py-4 font-bold text-purple-900">Title</th>
            <th className="px-6 py-4 font-bold text-purple-900">Location</th>
            <th className="px-6 py-4 font-bold text-purple-900">Rent</th>
            <th className="px-6 py-4 font-bold text-purple-900">Room Type</th>
            <th className="px-6 py-4 font-bold text-purple-900">Contact</th>
            <th className="px-6 py-4 font-bold text-purple-900">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-white border-b  hover:bg-gray-50 dark:hover:bg-gray-100">
            <td
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
              className="px-6 py-4"
            >
              {person.title.slice(0, 10)}
            </td>
            <td
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
              className="px-6 py-4"
            >
              {person.location.slice(0, 10)}
            </td>
            <td className="px-6 py-4">${person.rentAmount}</td>
            <td className="px-6 py-4">{person.roomType}</td>
            <td
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
              className="px-6 py-4"
            >
              {person.contactInfo.slice(0, 11)}
            </td>
            <td className="px-6 py-4 space-x-2">
              <Link to={`/details/${person._id}`}>
                <button className="px-3 flex items-center py-1 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow hover:scale-105 transition-all">
                  <FaEye /> <span>See More</span>
                </button>
              </Link>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default BrowseListing;
