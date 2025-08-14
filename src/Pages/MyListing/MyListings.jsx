import React, { use, useEffect, useState } from "react";
// import { useLoaderData } from 'react-router';
import ListingTable from "./ListingTable";
import { AuthContext } from "../../Context/AuthContext";

const MyListings = () => {
  // const personalData = useLoaderData()

  const { user } = use(AuthContext);
  const [myPosts, setMyPosts] = useState([]);

  useEffect(() => {
    if (user?.email) {
      console.log("Current user email:", user?.email);

      fetch(
        `https://roomate-finder-website-server.vercel.app/myperson?email=${user.email}`
      )
        .then((res) => res.json())
        .then((data) => setMyPosts(data));
    }
  }, [user]);

  const handleDelete = (_id) => {
    console.log(_id);
    fetch(`https://roomate-finder-website-server.vercel.app/person/${_id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.deletedCount > 0) {
          setMyPosts((prev) => prev.filter((post) => post._id !== _id));
        }
      });
  };

  return (
    <div className="my-20">
      {myPosts.length === 0 ? (
        <div className="text-center text-purple-500 mt-20 space-y-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
            alt="No data"
            className="mx-auto w-50 h-50 opacity-70"
          />
          <h2 className="text-2xl text-black font-semibold">
            You haven’t added any listings yet.
          </h2>
          <p className="text-sm text-gray-500">
            Start posting to find your perfect roommate!
          </p>
        </div>
      ) : (
        <div>
          {myPosts.map((person) => (
            <ListingTable
              key={person._id}
              person={person}
              handleDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyListings;
