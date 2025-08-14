import React from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const ListingTable = ({ person, handleDelete }) => {
  const confirmDelete = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        handleDelete(_id);
        toast.success("Listing deleted successfully");
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        Swal.fire("Cancelled", "Your listing is safe :)", "error").then(
          (result) => {
            if (result.isConfirmed) {
              window.location.reload();
            }
          }
        );
      }
    });
  };

  return (
    <div className="p-6 bg-gradient-to-br from-purple-50 via-white to-purple-100 rounded-xl shadow-xl backdrop-blur-md border border-purple-200 overflow-x-auto">
      <h2 className="text-2xl font-bold text-purple-800 mb-4 text-center">
        🗂️ My Listings
      </h2>
      <table className="min-w-full border border-purple-300 shadow-md rounded-xl overflow-hidden">
        <thead className="bg-purple-100 text-purple-700">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold">Title</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Location
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Rent</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Room Type
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-purple-200">
          <tr className="hover:bg-purple-50 transition duration-200">
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-medium">
              {person.title.length > 30
                ? person.title.slice(0, 30) + "..."
                : person.title}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {person.location}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              ${person.rentAmount}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {person.roomType}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
              <div className="flex gap-2">
                <Link to={`/edit-listing/${person._id}`}>
                  <button className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition">
                    Edit
                  </button>
                </Link>
                <button
                  onClick={() => confirmDelete(person._id)}
                  className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ListingTable;
