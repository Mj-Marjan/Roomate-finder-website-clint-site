import React from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebook,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
import { motion } from "framer-motion";
const ContactDetails = () => {
  return (
    <div className="bg-gray-50  py-16 px-4 sm:px-6 lg:px-8 my-10">
      <div className="max-w-7xl mx-auto">
        {/* শিরোনাম */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            আমাদের সাথে যোগাযোগ করুন
          </h2>
          <p className="text-gray-600">
            যেকোনো প্রশ্ন বা সহযোগিতার জন্য আমরা আছি ২৪/৭
          </p>
        </motion.div>

        {/* যোগাযোগ তথ্য গ্রিড */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* লোকেশন কার্ড */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow"
          >
            <div className="text-center">
              <div className="inline-block p-4 bg-orange-100 rounded-full mb-4">
                <FaMapMarkerAlt className="text-3xl text-orange-500" />
              </div>
              <h3 className="text-xl text-orange-500 font-semibold mb-4">
                অফিস ঠিকানা
              </h3>
              <address className="text-gray-600 not-italic">
                বাড়ি নং ১২৩, রোড নং ০৭
                <br />
                বনানী, ঢাকা-১২১৩
                <br />
                বাংলাদেশ
              </address>
            </div>
          </motion.div>

          {/* কল ও ইমেইল কার্ড */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow"
          >
            <div className="text-center space-y-6">
              <div className="inline-block p-4 bg-orange-100 rounded-full mb-4">
                <FaPhone className="text-3xl text-orange-500" />
              </div>
              <h3 className="text-xl text-orange-500 font-semibold mb-4">
                ফোন ও ইমেইল
              </h3>
              <div className="space-y-3">
                <p className="text-gray-600">
                  <a
                    href="tel:+8801234567890"
                    className="hover:text-orange-500"
                  >
                    +880 1234-567890
                  </a>
                </p>
                <p className="text-gray-600">
                  <a
                    href="mailto:support@roomie.com"
                    className="hover:text-orange-500"
                  >
                    support@roomie.com
                  </a>
                </p>
              </div>
            </div>
          </motion.div>

          {/* সময় ও সোশ্যাল মিডিয়া */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow"
          >
            <div className="text-center space-y-6">
              <div className="inline-block p-4 bg-orange-100 rounded-full mb-4">
                <FaClock className="text-3xl text-orange-500" />
              </div>
              <h3 className="text-xl text-orange-500 font-semibold mb-4">
                কর্মঘণ্টা
              </h3>
              <div className="space-y-3 mb-8">
                <p className="text-gray-600">
                  শনি-বৃহস্পতি: সকাল ৯টা - রাত ১০টা
                </p>
                <p className="text-gray-600">শুক্রবার: বন্ধ</p>
              </div>
              <div className="flex justify-center gap-4">
                <a href="#" className="text-gray-600 hover:text-orange-500">
                  <FaFacebook className="text-2xl" />
                </a>
                <a href="#" className="text-gray-600 hover:text-orange-500">
                  <FaInstagram className="text-2xl" />
                </a>
                <a href="#" className="text-gray-600 hover:text-orange-500">
                  <FaTwitter className="text-2xl" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ইমার্জেন্সি সাপোর্ট */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-12 text-center bg-orange-50 p-6 rounded-xl"
        >
          <h3 className="text-xl text-black font-semibold mb-2">
            জরুরি সহায়তা
          </h3>
          <p className="text-gray-600">
            ২৪/৭ ইমার্জেন্সি হেল্পলাইন: <br />
            <a
              href="tel:+8801712345678"
              className="text-orange-500 font-medium"
            >
              +880 1712-345678
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactDetails;
