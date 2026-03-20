"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock, Zap } from "lucide-react";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      router.push("/user/login");
      return;
    }

    fetch(`/api/bookings?userId=${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setBookings(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-ev-mint p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center gap-4 mb-10">
          <button
            onClick={() => router.push("/user/search")}
            className="p-2 bg-white rounded-full shadow-md"
          >
            <ArrowLeft />
          </button>
          <h1 className="text-4xl font-black text-ev-dark underline decoration-ev-emerald">
            My Bookings
          </h1>
        </header>

        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white p-6 rounded-2xl shadow-xl flex justify-between items-center border-r-8 border-ev-emerald"
            >
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Zap className="text-ev-emerald" size={20} />{" "}
                  {booking.bunkName}
                </h3>
                <p className="text-gray-500 font-medium">
                  Slot Number:{" "}
                  <span className="text-ev-dark font-bold">
                    #{booking.slotNumber}
                  </span>
                </p>
                <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                  <Clock size={12} />{" "}
                  {new Date(booking.bookingDate).toLocaleString()}
                </p>
              </div>
              <div className="bg-green-100 text-ev-green px-4 py-2 rounded-full font-bold text-sm">
                {booking.status}
              </div>
            </div>
          ))}
          {!loading && bookings.length === 0 && (
            <div className="text-center py-20 text-gray-400 font-bold">
              You haven't booked any slots yet!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
