import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
const TermsConditions = () => {
  return (
    <div className="my-8">
      {/* হেডিং */}
      <div className="flex items-center gap-2 mb-4">
        <FaMapMarkerAlt className="text-orange-500 text-xl" />
        <h2 className="text-2xl font-bold">আমাদের অবস্থান</h2>
      </div>

      {/* গুগল ম্যাপ এম্বেড */}
      <div className="rounded-xl overflow-hidden shadow-lg border">
        <iframe
          title="Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.063714440663!2d90.38423731543076!3d23.74638998459117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b33cff4453%3A0x1d4c1041e1b5b595!2sDhanmondi%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1659192318574!5m2!1sen!2sbd"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          className="bg-gray-100"
        ></iframe>
      </div>
    </div>
  );
};

export default TermsConditions;
