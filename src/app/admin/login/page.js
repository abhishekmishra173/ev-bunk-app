"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react"; // Added ArrowLeft icon
import { logger } from "../../../utils/logger";

export default function AdminLogin() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    logger.action("admin", "Login Attempt", { email: formData.email });

    try {
      // 1. CHECK MONGODB FOR CREDENTIALS
      const res = await fetch("/api/auth/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, action: "login" }),
      });

      const data = await res.json();

      if (res.ok) {
        logger.info("Admin Login Successful", { email: formData.email });
        // Optional: Save admin session
        localStorage.setItem("adminId", "active");
        router.push("/admin/dashboard");
      } else {
        throw new Error(data.error || "Invalid credentials");
      }
    } catch (err) {
      logger.error("Admin Login Failed", err.message);
      setError(err.message || "Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center p-4 font-sans relative">
      {/* Back to Home Button */}
      <button
        onClick={() => router.push("/")}
        className="absolute top-8 left-8 cursor-pointer p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all group border border-[var(--color-ev-emerald)]/20"
        title="Back to Home"
      >
        <ArrowLeft className="w-6 h-6 text-[var(--color-ev-dark)] group-hover:text-[var(--color-ev-emerald)] transition-colors" />
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border-t-4 border-[var(--color-ev-cyan)]"
      >
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold bg-[var(--background-image-heading-gradient)] bg-clip-text text-transparent mb-3">
            Admin Portal
          </h2>
          <p className="text-[var(--color-ev-dark)]/70 font-medium">
            Sign in to manage your EV Bunk
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm font-semibold text-center animate-pulse">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[var(--color-ev-dark)] font-bold mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 text-[var(--color-ev-dark)] focus:outline-none focus:border-[var(--color-ev-cyan)] focus:ring-2 focus:ring-[var(--color-ev-cyan)]/50 transition-all"
              placeholder="admin@evbunk.com"
            />
          </div>
          <div>
            <label className="block text-[var(--color-ev-dark)] font-bold mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 text-[var(--color-ev-dark)] focus:outline-none focus:border-[var(--color-ev-emerald)] focus:ring-2 focus:ring-[var(--color-ev-emerald)]/50 transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="cursor-pointer w-full bg-[var(--color-ev-dark)] text-[var(--color-ev-mint)] font-bold py-4 rounded-xl shadow-lg hover:bg-[var(--color-ev-cyan)] hover:text-[var(--color-ev-dark)] transition-all duration-300 transform hover:-translate-y-1 mt-4"
          >
            Access Dashboard
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-[var(--color-ev-dark)]/70">
            Don't have a station registered yet? <br />
            <Link
              href="/admin/register"
              className="cursor-pointer text-[var(--color-ev-emerald)] font-bold hover:text-[var(--color-ev-cyan)] transition-colors mt-2 inline-block"
            >
              Register your Bunk here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
