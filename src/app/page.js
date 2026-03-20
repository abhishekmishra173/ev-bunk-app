"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation"; // 1. Imported useRouter

export default function Home() {
  const router = useRouter(); // 2. Initialized router

  // 3. Added the Smart Routing Logic
  const handleFindNearbyBunk = (e) => {
    e.preventDefault();

    // Check if actively logged in
    const userId = localStorage.getItem("userId");
    if (userId) {
      router.push("/user/search");
      return;
    }

    // Check if they have visited before
    const hasVisited = localStorage.getItem("hasVisitedBefore");
    if (hasVisited) {
      router.push("/user/login"); // Returning user -> Login
    } else {
      localStorage.setItem("hasVisitedBefore", "true");
      router.push("/user/register"); // First time ever -> Register
    }
  };

  return (
    <main className="min-h-screen text-ev-dark overflow-hidden font-sans flex flex-col">
      {/* Navbar */}
      <nav className="w-full p-6 flex justify-between items-center bg-white/30 backdrop-blur-md fixed top-0 z-50">
        <div className="text-2xl font-bold bg-heading-gradient bg-clip-text text-transparent">
          EV Bunk Connect
        </div>
        <div className="space-x-4 flex items-center">
          <Link
            href="/user/login"
            className="cursor-pointer text-ev-dark font-semibold hover:text-ev-emerald transition-colors duration-300"
          >
            Login
          </Link>
          <Link
            href="/user/register"
            className="cursor-pointer inline-block bg-ev-emerald text-white px-6 py-2.5 rounded-full font-semibold shadow-md hover:shadow-xl hover:bg-ev-green transition-all duration-300 transform hover:-translate-y-1"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col justify-center items-center text-center px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 max-w-4xl"
        >
          {/* 4. Updated Main Heading to fit the EV Theme */}
          <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tight bg-heading-gradient bg-clip-text text-transparent drop-shadow-sm pb-2">
            Smart EV Charging <br /> Network
          </h1>

          <p className="text-lg md:text-xl text-ev-dark/80 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
            Effortlessly access charging stations within your driving range.
            Check slot availability, book your spot, and eliminate the queue.
          </p>

          <div className="flex justify-center gap-6">
            {/* 5. Converted Link to a Button to use the smart logic */}
            <button
              onClick={handleFindNearbyBunk}
              className="cursor-pointer inline-block bg-ev-emerald text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-1 hover:bg-ev-cyan hover:text-ev-dark transition-all duration-300"
            >
              Find Nearby Bunk
            </button>

            <Link
              href="/admin/login"
              className="cursor-pointer inline-block bg-transparent border-2 border-ev-dark text-ev-dark font-bold py-4 px-8 rounded-full hover:bg-ev-dark hover:text-ev-mint hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              Admin Portal
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
