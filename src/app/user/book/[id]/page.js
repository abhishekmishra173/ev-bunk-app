"use client";
import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Zap, MapPin, Phone } from "lucide-react";
import dynamic from "next/dynamic";

// Map Import
const BunkMap = dynamic(() => import("../../../../components/BunkMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-gray-100 animate-pulse flex items-center justify-center rounded-3xl">
      Loading Map...
    </div>
  ),
});

export default function BookingPage({ params }) {
  const router = useRouter();
  const resolvedParams = use(params); // Next.js 15 Fix
  const id = resolvedParams.id;

  const [bunk, setBunk] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch Bunk Data
  useEffect(() => {
    const fetchBunkDetails = async () => {
      try {
        const res = await fetch(`/api/bunks/${id}`);
        if (!res.ok) throw new Error("Bunk not found");
        const data = await res.json();
        setBunk(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBunkDetails();
  }, [id]);

  // Handle Database Sync on Booking
  const handleConfirm = async () => {
    if (!selectedSlot) return alert("Please select a slot first!");

    // 1. Check if user is actually logged in
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("You must be logged in to book a slot!");
      router.push("/user/login");
      return;
    }

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userId,
          bunkId: bunk._id,
          bunkName: bunk.name,
          slotNumber: selectedSlot,
        }),
      });

      if (res.ok) {
        // Decrease Bunk Availability
        await fetch(`/api/bunks/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ available: bunk.available - 1 }),
        });

        alert(`Success! Slot #${selectedSlot} booked.`);
        router.push("/user/my-bookings");
      } else {
        // 2. Actually read the error from the database so we aren't guessing
        const errorData = await res.json();
        alert(`Database Error: ${errorData.error || "Unknown error"}`);
        console.error("Backend Error:", errorData);
      }
    } catch (err) {
      console.error("Network Error:", err);
      alert("Booking failed. Is your local server running?");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center font-bold text-ev-emerald text-xl">
        Loading Station Data...
      </div>
    );
  if (!bunk)
    return (
      <div className="min-h-screen flex items-center justify-center font-bold text-red-500 text-xl">
        Error: Station not found.
      </div>
    );

  // Generate an array of slots based on the totalSlots in DB
  const slots = Array.from({ length: bunk.totalSlots }, (_, i) => i + 1);

  return (
    <div className="min-h-screen p-6 bg-ev-mint flex flex-col items-center font-sans">
      {/* Header */}
      <div className="w-full max-w-6xl mb-8 flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="cursor-pointer p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
        >
          <ArrowLeft className="w-6 h-6 text-ev-dark" />
        </button>
        <h1 className="text-4xl font-black bg-heading-gradient bg-clip-text text-transparent pb-1">
          Reserve Charging Slot
        </h1>
      </div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8">
        {/* Left Side: Info & The Missing Slots Grid */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border-l-8 border-ev-emerald">
            <h2 className="text-3xl font-bold text-ev-dark mb-4 flex items-center gap-3">
              <Zap className="text-ev-emerald w-8 h-8" /> {bunk.name}
            </h2>
            <p className="flex items-start gap-2 text-gray-600 mb-3 font-medium">
              <MapPin className="w-5 h-5 mt-1 shrink-0 text-gray-400" />{" "}
              {bunk.address}
            </p>
            <div className="inline-block bg-ev-mint px-4 py-2 rounded-xl text-ev-dark font-bold border border-ev-emerald/20">
              Available Slots: {bunk.available} / {bunk.totalSlots}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h2 className="text-xl font-bold mb-6 border-b pb-3 text-ev-dark">
              Select a Charging Point
            </h2>

            {/* The Restored Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 mb-8">
              {slots.map((num) => {
                const isOccupied = num > bunk.available;
                const isSelected = selectedSlot === num;
                return (
                  <button
                    key={num}
                    disabled={isOccupied}
                    onClick={() => setSelectedSlot(num)}
                    className={`h-14 rounded-xl font-bold text-xl transition-all cursor-pointer ${
                      isOccupied
                        ? "bg-red-50 text-red-200 cursor-not-allowed border border-red-100"
                        : isSelected
                          ? "bg-ev-dark text-ev-cyan scale-105 shadow-lg border-2 border-ev-cyan"
                          : "bg-green-50 text-ev-green hover:bg-ev-emerald hover:text-white border border-green-100"
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleConfirm}
              disabled={!selectedSlot}
              className={`w-full py-4 rounded-2xl font-black text-xl transition-all shadow-md ${
                selectedSlot
                  ? "bg-ev-emerald text-white hover:bg-ev-green hover:-translate-y-1 cursor-pointer"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {selectedSlot
                ? `Confirm Slot #${selectedSlot}`
                : "Please Select a Slot"}
            </button>
          </div>
        </div>

        {/* Right Side: Map */}
        <div className="bg-white p-4 rounded-3xl shadow-xl min-h-[500px] overflow-hidden">
          <BunkMap bunks={[bunk]} centerLat={bunk.lat} centerLng={bunk.lng} />
        </div>
      </div>
    </div>
  );
}
