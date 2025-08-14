import React, { useEffect, useState } from "react";
import BenifitItem from "./BenifitItem";

const Benifit = () => {
  const [slider, setSlider] = useState([]);

  useEffect(() => {
    fetch("/Detail.json")
      .then((res) => res.json())
      .then((data) => setSlider(data));
  }, []);
  return (
    <section className="py-12 px-4 rounded-3xl mt-20 bg-gradient-to-br from-purple-70 to-blue-300 text-gray-800">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-base-content mb-10">
        🚀 Why Choose Us
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {slider.map((item, index) => (
          <BenifitItem key={index} benefit={item} />
        ))}
      </div>
    </section>
  );
};

export default Benifit;
