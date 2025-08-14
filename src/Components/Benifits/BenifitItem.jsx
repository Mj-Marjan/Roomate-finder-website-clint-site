import React from "react";
import { motion } from "framer-motion";

const BenifitItem = ({ benefit }) => {
  const { icon, title, description } = benefit;

  return (
    <motion.div
      className="p-6 rounded-3xl shadow-2xl text-white cursor-pointer"
      style={{
        background: "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
        minWidth: "280px",
      }}
      animate={{
        y: [0, -10, 0], // uthe pore bounce korche
        boxShadow: [
          "0px 10px 20px rgba(0,0,0,0.1)",
          "0px 20px 30px rgba(0,0,0,0.2)",
          "0px 10px 20px rgba(0,0,0,0.1)",
        ],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      }}
    >
      <div className="text-6xl mb-5">{icon}</div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-base text-white/90">{description}</p>
    </motion.div>
  );
};

export default BenifitItem;
