import React from "react";
import { useLoaderData } from "react-router";
import RoommateCard from "./RoommateCard";

const Feature = () => {
  const personData = useLoaderData();
  console.log(personData);

  const availablePosts = personData
    .filter((person) => person.availability === "available")
    .slice(0, 6);

  return (
    <div className="w-11/12 mx-auto">
      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 drop-shadow-lg mb-10">
        Featured Roommates Post
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {availablePosts.map((person) => (
          <RoommateCard key={person._id} person={person}></RoommateCard>
        ))}
      </div>
    </div>
  );
};

export default Feature;
