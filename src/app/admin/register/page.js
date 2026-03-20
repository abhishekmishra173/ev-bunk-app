"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Added for navigation
import { ArrowLeft } from "lucide-react"; // Added for the icon
import { logger } from "../../../utils/logger";
// import { auth, db } from '../../../firebase';
// import { createUserWithEmailAndPassword } from 'firebase/auth';

export default function AdminRegister() {
  const router = useRouter(); // Initialize router
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    bunkName: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    logger.action("admin", "Registration Attempt", { email: formData.email });

    try {
      // 1. ACTUALLY SEND DATA TO MONGODB API
      const res = await fetch("/api/auth/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Assuming your backend expects an 'action' flag based on our previous setup
        body: JSON.stringify({ ...formData, action: "register" }),
      });

      const data = await res.json();

      if (res.ok) {
        logger.info("Admin Registered Successfully", { email: formData.email });
        alert("Admin Registration successful! You can now log in.");
        router.push("/admin/login");
      } else {
        alert(data.error || "Registration failed. Email might already exist.");
      }
    } catch (error) {
      logger.error("Registration Failed", error.message);
      alert("Network error. Is your server running?");
    }
  };
  return (
    <div className="min-h-screen bg-ev-mint flex justify-center items-center p-4 relative">
      {/* Back to Home Button */}
      <button
        onClick={() => router.push("/")}
        className="absolute top-8 left-8 cursor-pointer p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all group border border-ev-emerald/20"
        title="Back to Home"
      >
        <ArrowLeft className="w-6 h-6 text-ev-dark group-hover:text-ev-emerald transition-colors" />
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-t-4 border-ev-emerald"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-heading-gradient bg-clip-text text-transparent mb-2">
            Partner With Us
          </h2>
          <p className="text-ev-dark/70">
            Register your EV Bunk to the network
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block text-ev-dark font-semibold mb-1">
              Admin Name
            </label>
            <input
              type="text"
              name="name"
              required
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-ev-emerald focus:ring-1 focus:ring-ev-emerald transition-all"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-ev-dark font-semibold mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-ev-cyan focus:ring-1 focus:ring-ev-cyan transition-all"
              placeholder="admin@evbunk.com"
            />
          </div>
          <div>
            <label className="block text-ev-dark font-semibold mb-1">
              Bunk Station Name
            </label>
            <input
              type="text"
              name="bunkName"
              required
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-ev-emerald focus:ring-1 focus:ring-ev-emerald transition-all"
              placeholder="Green Energy Hub"
            />
          </div>
          <div>
            <label className="block text-ev-dark font-semibold mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-ev-cyan focus:ring-1 focus:ring-ev-cyan transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-ev-emerald text-white font-bold py-3 rounded-lg shadow-md hover:bg-ev-cyan hover:text-ev-dark transition-colors duration-300 mt-4"
          >
            Register Bunk
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-ev-dark/70">
          Already registered?{" "}
          <Link
            href="/admin/login"
            className="text-ev-emerald font-bold hover:underline"
          >
            Login here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
