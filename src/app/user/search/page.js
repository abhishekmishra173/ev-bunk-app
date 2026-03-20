"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import dynamic from "next/dynamic";

const BunkMap = dynamic(() => import("../../../components/BunkMap"), {
  ssr: false,
});

export default function SearchBunk() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [bunks, setBunks] = useState([]);

  useEffect(() => {
    fetch("/api/bunks")
      .then((res) => res.json())
      .then((data) => setBunks(data));
  }, []);

  const filtered = bunks.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen p-6 bg-ev-mint flex flex-col items-center">
      <div className="w-full max-w-6xl mb-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/")}
            className="cursor-pointer p-2 bg-white rounded-full shadow-sm"
          >
            <ArrowLeft className="w-6 h-6 text-ev-dark" />
          </button>
          <h1 className="text-4xl font-extrabold bg-heading-gradient bg-clip-text text-transparent">
            Find Charging Stations
          </h1>
        </div>
      </div>
      <div className="w-full max-w-6xl grid lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-3xl shadow-xl h-[600px] flex flex-col">
          <input
            placeholder="Search area..."
            className="p-3 border rounded-xl mb-4"
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="overflow-y-auto pr-2">
            {filtered.map((b) => (
              <div
                key={b._id}
                className="p-4 border-2 rounded-2xl mb-4 bg-green-50/30"
              >
                <h3 className="font-bold text-lg">{b.name}</h3>
                <p className="text-sm text-gray-500 mb-2">{b.address}</p>
                <button
                  onClick={() => router.push(`/user/book/${b._id}`)}
                  className="w-full bg-ev-dark text-white py-2 rounded-lg font-bold"
                >
                  Book Slot
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl overflow-hidden min-h-[500px]">
          <BunkMap bunks={filtered} centerLat={19.845} centerLng={74.0} />
        </div>
      </div>
    </div>
  );
}
