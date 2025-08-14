import React, { use } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const Login = () => {
  const { signInUser, googleSignIn } = use(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signInUser(email, password)
      .then((result) => {
        console.log(result.user);
        toast.success("Login successful");
        navigate(location?.state || "/");
      })
      .catch((error) => {
        toast.error("❌ " + error.message);
      });
  };

  const handleGoogleLogIn = () => {
    googleSignIn()
      .then((result) => {
        console.log(result.user);
        toast.success("Login successful");
        navigate(location?.state || "/");
      })
      .catch((error) => {
        toast.error("❌ " + error.message);
      });
  };

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-white to-indigo-200 px-4"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="w-full max-w-md p-8 rounded-2xl shadow-2xl backdrop-blur-md bg-white/40 border border-white/30">
        <h1 className="text-4xl font-bold text-center text-purple-700 mb-8">🔐 Login</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block font-medium text-purple-700">Email</label>
            <input
              type="email"
              name="email"
              className="w-full input input-bordered rounded-xl"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block font-medium text-purple-700">Password</label>
            <input
              type="password"
              name="password"
              className="w-full input input-bordered rounded-xl"
              placeholder="•••••••"
              required
            />
          </div>
          <div className="flex justify-between text-sm text-purple-600">
            <Link to="#" className="hover:underline">Forgot password?</Link>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="btn w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl shadow-lg hover:shadow-2xl transition"
          >
            Login
          </motion.button>
        </form>

        <div className="divider my-6 text-sm text-purple-400">OR</div>

        {/* Google Sign-in Button */}
        <motion.button
          whileHover={{ scale: 1.05, rotate: 1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleGoogleLogIn}
          className="btn w-full flex items-center justify-center gap-3 bg-white border border-gray-300 shadow-md hover:shadow-lg transition rounded-xl"
        >
         <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Login with Google
        </motion.button>

        <p className="text-center mt-4 text-sm text-purple-600">
          Don’t have an account?
          <Link className="ml-1 text-blue-500 font-semibold hover:underline" to="/register">
            Register
          </Link>
        </p>
      </div>
    </motion.div>
  );
};

export default Login;
