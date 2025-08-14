import React, { use } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";
import { updateProfile } from "firebase/auth";

const Register = () => {
  const { createUser, googleSignIn } = use(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photoUrl = form.photoUrl.value;
    const password = form.password.value;

    if (password.length < 6) {
      toast.error("❌ Password must be at least 6 characters");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      toast.error("❌ Password must include at least one uppercase letter");
      return;
    }
    if (!/[a-z]/.test(password)) {
      toast.error("❌ Password must include at least one lowercase letter");
      return;
    }
    if (name.length < 1) {
      toast.error("❌ Name must be Added");
      return;
    }
    if (photoUrl.length < 1) {
      toast.error("❌ Photo URL must be Added");
      return;
    }
    if (email.length < 1) {
      toast.error("❌ Email must be Added");
      return;
    }

    createUser(email, password)
      .then(async (result) => {
        const user = result.user;
        updateProfile(user, {
          displayName: name,
          photoURL: photoUrl,
        });
        toast.success("✅ User created successfully");
        navigate("/");
      })
      .catch((error) => {
        toast.error("❌ Profile update failed");
        console.error(error);
      });
  };

  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        toast.success("✅ Google login successful");
        navigate("/");
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 w-full max-w-md shadow-xl transition-all duration-300 hover:shadow-fuchsia-500/30">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-6 drop-shadow-lg">
          Register now!
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="👤 Name"
            className="input w-full bg-transparent text-white placeholder:text-white/70 border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
          />
          <input
            type="email"
            name="email"
            placeholder="📧 Email"
            className="input w-full bg-transparent text-white placeholder:text-white/70 border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
          />
          <input
            type="text"
            name="photoUrl"
            placeholder="🖼️ Photo URL"
            className="input w-full bg-transparent text-white placeholder:text-white/70 border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
          />
          <input
            type="password"
            name="password"
            placeholder="🔒 Password"
            className="input w-full bg-transparent text-white placeholder:text-white/70 border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
          />

          <button
            type="submit"
            className="w-full py-3 mt-2 rounded-xl bg-gradient-to-r from-pink-500 to-blue-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Register
          </button>
        </form>

        <p className="mt-4 text-white text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 underline">
            Login
          </Link>
        </p>

        <div className="divider text-white/30">or</div>

        <button
          onClick={handleGoogleSignIn}
          className="w-full py-3 mt-2 flex items-center justify-center gap-2 rounded-xl bg-white text-black font-semibold hover:scale-105 transition-all duration-300 shadow-md"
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
          Sign up with Google
        </button>
      </div>
    </div>
  );
};

export default Register;
