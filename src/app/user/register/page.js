"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function UserRegister() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, action: "register" }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registration successful! You can now log in.");
        router.push("/user/login");
      } else {
        alert(data.error || "Registration failed. Email might already exist.");
      }
    } catch (err) {
      alert("Network error. Please check your connection.");
    }
  };

  return (
    <div className="min-h-screen bg-ev-mint flex justify-center items-center p-4 relative font-sans">
      <button
        onClick={() => router.push("/")}
        className="absolute top-8 left-8 cursor-pointer p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all border border-ev-emerald/20 group"
      >
        <ArrowLeft className="w-6 h-6 text-ev-dark group-hover:text-ev-emerald" />
      </button>

      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border-t-4 border-ev-emerald">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-ev-dark mb-2">
            Create Account
          </h2>
          <p className="text-gray-500">Join EV Bunk as a User</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block text-ev-dark font-bold mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              required
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-ev-emerald focus:ring-2 focus:ring-ev-emerald/50 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-ev-dark font-bold mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-ev-emerald focus:ring-2 focus:ring-ev-emerald/50 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-ev-dark font-bold mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-ev-emerald focus:ring-2 focus:ring-ev-emerald/50 outline-none transition-all"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-ev-emerald text-white font-bold py-4 rounded-xl shadow-lg hover:bg-ev-green transition-all cursor-pointer mt-2"
          >
            Register Account
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            href="/user/login"
            className="text-ev-emerald font-bold hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
