import React, { use } from "react";
import { motion } from "framer-motion";
import { useLoaderData } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import Swal from "sweetalert2";

const EditInformation = () => {
  const userData = useLoaderData();

  const { user } = use(AuthContext);

  const {
    _id,
    title,
    location,
    rentAmount,
    roomType,
    lifestylePreferences,
    description,
    availability,
    contactInfo,
    userEmail,
  } = userData;

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const roomateData = Object.fromEntries(formData.entries());
    roomateData.userEmail = user?.email;
    roomateData.lifestyle = formData.getAll("lifestyle");
    console.log(roomateData);

    fetch(`https://roomate-finder-website-server.vercel.app/person/${_id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(roomateData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Roommate Data Updated Successfully",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  const lifestyleOptions = [
    "Pets",
    "Smoking",
    "Night Owl",
    "Vegetarian",
    "Early Riser",
    "Student",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-purple-700 hover:text-purple-900 transition-all duration-300 drop-shadow-md">
            Update Your Perfect Roommate Data
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Update Your Past Data And Catch Your Perfect Roommate
          </p>
        </div>

        <form
          onSubmit={handleUpdate}
          className="bg-white shadow-xl rounded-3xl p-8 space-y-8 border border-purple-100"
        >
          {/* Read-Only User Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Name
              </label>
              <input
                type="text"
                // defaultValue={user?.displayName}
                value={user?.displayName || ""}
                readOnly
                className="w-full px-4 py-2 bg-gray-100 rounded-lg border border-gray-200 cursor-not-allowed text-gray-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Email
              </label>
              <input
                type="email"
                // defaultValue={user?.email}
                value={user?.email}
                readOnly
                className="w-full px-4 py-2 bg-gray-100 rounded-lg border border-gray-200 cursor-not-allowed text-gray-500"
              />
            </div>
          </div>

          {/* Form Inputs */}
          <div className="space-y-6">
            <input
              type="text"
              name="title"
              defaultValue={title}
              placeholder="Listing Title"
              className="w-full px-4 py-3 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition-all"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                name="location"
                defaultValue={location}
                placeholder="Location"
                className="w-full px-4 py-3 text-black border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition-all"
              />
              <input
                type="number"
                placeholder="Rent Amount ($)"
                defaultValue={rentAmount}
                name="rentAmount"
                className="w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <select
                name="roomType"
                defaultValue={roomType}
                className="w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition-all"
              >
                <option value="">Select Room Type</option>
                <option value="Single">Single</option>
                <option value="Shared">Shared</option>
                <option value="Studio">Studio</option>
              </select>

              <select
                name="availability"
                defaultValue={availability}
                className="w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition-all"
              >
                <option value="available">Available</option>
                <option value="not-available">Not Available</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Lifestyle Preferences
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {lifestyleOptions.map((option) => (
                  <label key={option} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      defaultChecked={lifestylePreferences?.includes(option)}
                      name="lifestyle"
                      value={option}
                      className="text-purple-600 focus:ring-purple-500 rounded"
                    />
                    <span className="text-gray-700 text-sm">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <textarea
              placeholder="Description"
              defaultValue={description}
              name="description"
              rows="4"
              className="w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition-all"
            />

            <input
              type="text"
              placeholder="Contact Information"
              defaultValue={contactInfo}
              name="contactInfo"
              className="w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-purple-700 transition-all transform hover:scale-105"
          >
            Update
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default EditInformation;
