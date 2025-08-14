import React from "react";
import { useLoaderData } from "react-router";
import BrowseListing from "./BrowseListing";

const AllData = () => {
  const personData = useLoaderData();
  return (
    <div className="w-11/12 mx-auto ">
      <h1 className="text-3xl mt-20 md:text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 drop-shadow-lg mb-10">
        Browse All Data
      </h1>
      <div className="my-10">
        {personData.map((person) => (
          <BrowseListing key={person._id} person={person}></BrowseListing>
        ))}
      </div>
    </div>
  );
};

export default AllData;
