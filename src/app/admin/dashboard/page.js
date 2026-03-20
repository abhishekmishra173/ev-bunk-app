"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Plus,
  Settings,
  Trash2,
  Edit3,
  LogOut,
  Calendar,
  User,
  Zap,
} from "lucide-react";
import { logger } from "../../../utils/logger";

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("create");
  const [bunks, setBunks] = useState([]);
  const [allBookings, setAllBookings] = useState([]); // New state for bookings
  const [loading, setLoading] = useState(true);

  // --- FORM STATES ---
  const [newBunk, setNewBunk] = useState({
    name: "",
    address: "",
    lat: "",
    lng: "",
    totalSlots: 0,
  });

  const [editingBunkId, setEditingBunkId] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  // --- 1. FETCH ALL DATA FROM MONGODB ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetching both Bunks and Bookings
        const [bunksRes, bookingsRes] = await Promise.all([
          fetch("/api/bunks"),
          fetch("/api/admin/bookings"),
        ]);

        const bunksData = await bunksRes.json();
        const bookingsData = await bookingsRes.json();

        setBunks(bunksData);
        setAllBookings(bookingsData);

        logger.info("Successfully fetched all data from MongoDB Atlas");
      } catch (err) {
        logger.error("Failed to fetch from MongoDB", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    logger.action("admin", "Logged Out");
    router.push("/admin/login");
  };

  // --- 2. CREATE NEW BUNK ---
  const handleCreateBunk = async (e) => {
    e.preventDefault();
    logger.action("admin", "Attempting to create bunk", newBunk);

    try {
      const bunkData = {
        ...newBunk,
        available: newBunk.totalSlots,
        lat: parseFloat(newBunk.lat),
        lng: parseFloat(newBunk.lng),
      };

      const res = await fetch("/api/bunks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bunkData),
      });

      if (res.ok) {
        const savedBunk = await res.json();
        logger.info("Bunk saved to MongoDB successfully");
        setBunks([...bunks, savedBunk]);
        setNewBunk({ name: "", address: "", lat: "", lng: "", totalSlots: 0 });
        alert("Success! Station added to MongoDB.");
      }
    } catch (error) {
      logger.error("Creation failed", error);
      alert("Error saving bunk.");
    }
  };

  // --- 3. SAVE EDITED BUNK ---
  const handleSaveEdit = async () => {
    if (!editingBunkId) return;
    logger.action("admin", "Saving edited bunk", { id: editingBunkId });

    try {
      const res = await fetch(`/api/bunks/${editingBunkId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editFormData),
      });

      if (res.ok) {
        const updatedBunk = await res.json();
        setBunks(bunks.map((b) => (b._id === editingBunkId ? updatedBunk : b)));
        setEditingBunkId(null);
        logger.info("MongoDB Record Updated");
        alert("MongoDB Record Updated!");
      }
    } catch (err) {
      logger.error("Update Error", err);
    }
  };

  // --- 4. DELETE BUNK ---
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this station permanently from MongoDB?"))
      return;
    logger.action("admin", "Deleting Bunk", { id });

    try {
      const res = await fetch(`/api/bunks/${id}`, { method: "DELETE" });
      if (res.ok) {
        setBunks(bunks.filter((b) => b._id !== id));
        logger.info("Bunk deleted from MongoDB");
      } else {
        logger.error("Delete failed - Bunk not found in DB");
        alert("Delete failed. Check API.");
      }
    } catch (err) {
      logger.error("Delete failed", err);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center font-bold text-ev-emerald animate-pulse text-xl">
        Connecting to MongoDB Atlas...
      </div>
    );

  return (
    <div className="min-h-screen bg-ev-mint p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-10 bg-white p-6 rounded-2xl shadow-sm border-l-4 border-ev-emerald">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="cursor-pointer p-2 hover:bg-gray-100 rounded-full transition-colors"
              title="Go Back"
            >
              <ArrowLeft className="w-6 h-6 text-ev-dark" />
            </button>
            <div>
              <h1 className="text-4xl font-extrabold bg-heading-gradient bg-clip-text text-transparent pb-1">
                Admin Dashboard
              </h1>
              <p className="text-ev-dark/70 mt-1 font-medium">
                Full-Stack Bunk Management (MongoDB)
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="cursor-pointer bg-ev-dark text-white px-6 py-2 rounded-full hover:bg-ev-cyan transition-colors font-bold flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </header>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setActiveTab("create")}
            className={`cursor-pointer px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === "create" ? "bg-ev-emerald text-white shadow-lg" : "bg-white text-ev-dark/70 hover:bg-ev-cyan/20"}`}
          >
            <Plus className="w-5 h-5" /> Add Location
          </button>
          <button
            onClick={() => setActiveTab("manage-bunk")}
            className={`cursor-pointer px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === "manage-bunk" ? "bg-ev-emerald text-white shadow-lg" : "bg-white text-ev-dark/70 hover:bg-ev-cyan/20"}`}
          >
            <Settings className="w-5 h-5" /> Manage Bunks
          </button>
          <button
            onClick={() => setActiveTab("user-bookings")}
            className={`cursor-pointer px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === "user-bookings" ? "bg-ev-emerald text-white shadow-lg" : "bg-white text-ev-dark/70 hover:bg-ev-cyan/20"}`}
          >
            <Calendar className="w-5 h-5" /> User Bookings
          </button>
        </div>

        {/* Content Area */}
        <div className="bg-white p-8 rounded-2xl shadow-xl min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === "create" && (
              <motion.div
                key="create"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-2xl mx-auto"
              >
                <h2 className="text-2xl font-bold text-ev-dark mb-6 border-b pb-2">
                  Register New Bunk
                </h2>
                <form
                  onSubmit={handleCreateBunk}
                  className="grid grid-cols-2 gap-5"
                >
                  <div className="col-span-2">
                    <label className="text-sm font-bold text-ev-dark block mb-1">
                      Station Name
                    </label>
                    <input
                      type="text"
                      value={newBunk.name}
                      onChange={(e) =>
                        setNewBunk({ ...newBunk, name: e.target.value })
                      }
                      className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-ev-emerald"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-sm font-bold text-ev-dark block mb-1">
                      Address
                    </label>
                    <input
                      type="text"
                      value={newBunk.address}
                      onChange={(e) =>
                        setNewBunk({ ...newBunk, address: e.target.value })
                      }
                      className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-ev-emerald"
                      required
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Latitude"
                    value={newBunk.lat}
                    onChange={(e) =>
                      setNewBunk({ ...newBunk, lat: e.target.value })
                    }
                    className="px-4 py-2 border rounded-lg"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Longitude"
                    value={newBunk.lng}
                    onChange={(e) =>
                      setNewBunk({ ...newBunk, lng: e.target.value })
                    }
                    className="px-4 py-2 border rounded-lg"
                    required
                  />
                  <div className="col-span-2">
                    <label className="text-sm font-bold text-ev-dark block mb-1">
                      Total Charging Slots
                    </label>
                    <input
                      type="number"
                      value={newBunk.totalSlots}
                      onChange={(e) =>
                        setNewBunk({
                          ...newBunk,
                          totalSlots:
                            e.target.value === ""
                              ? ""
                              : parseInt(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2 border rounded-lg"
                      min="1"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="cursor-pointer col-span-2 bg-ev-emerald text-white font-bold py-4 rounded-xl hover:bg-ev-green shadow-md transition-all mt-4"
                  >
                    Push to MongoDB Atlas
                  </button>
                </form>
              </motion.div>
            )}

            {activeTab === "manage-bunk" && (
              <motion.div
                key="manage"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                <h2 className="text-2xl font-bold text-ev-dark mb-6 border-b pb-2">
                  Live Database Records
                </h2>
                <div className="space-y-4">
                  {bunks.map((bunk) => (
                    <div
                      key={bunk._id}
                      className="p-5 border rounded-2xl bg-gray-50/50 group hover:shadow-md transition-all"
                    >
                      {editingBunkId === bunk._id ? (
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            className="border p-2 rounded col-span-2 font-bold"
                            value={editFormData.name}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                name: e.target.value,
                              })
                            }
                          />
                          <input
                            className="border p-2 rounded col-span-2"
                            value={editFormData.address}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                address: e.target.value,
                              })
                            }
                          />
                          <button
                            onClick={handleSaveEdit}
                            className="cursor-pointer bg-ev-emerald text-white p-2 rounded-lg font-bold"
                          >
                            Save Changes
                          </button>
                          <button
                            onClick={() => setEditingBunkId(null)}
                            className="cursor-pointer bg-gray-400 text-white p-2 rounded-lg font-bold"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="font-bold text-xl text-ev-dark">
                              {bunk.name}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {bunk.address}
                            </p>
                            <p className="text-xs text-ev-emerald font-bold mt-1 uppercase tracking-wider">
                              Slots: {bunk.available} / {bunk.totalSlots}
                            </p>
                          </div>
                          <div className="flex gap-3">
                            <button
                              onClick={() => {
                                setEditingBunkId(bunk._id);
                                setEditFormData(bunk);
                              }}
                              className="cursor-pointer bg-gray-200 px-4 py-2 rounded-lg font-bold hover:bg-gray-300 flex items-center gap-2"
                            >
                              <Edit3 className="w-4 h-4" /> Edit
                            </button>
                            <button
                              onClick={() => handleDelete(bunk._id)}
                              className="cursor-pointer bg-red-100 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-200 flex items-center gap-2"
                            >
                              <Trash2 className="w-4 h-4" /> Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  {bunks.length === 0 && (
                    <p className="text-center text-gray-500 py-10 font-medium italic">
                      No charging stations found in MongoDB Atlas.
                    </p>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === "user-bookings" && (
              <motion.div
                key="bookings"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <h2 className="text-2xl font-bold text-ev-dark mb-6 border-b pb-2">
                  Global User Bookings
                </h2>
                <div className="space-y-4">
                  {allBookings.map((booking) => (
                    <div
                      key={booking._id}
                      className="p-5 border-l-4 border-ev-emerald rounded-2xl bg-gray-50/50 flex justify-between items-center group hover:shadow-md transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-ev-mint p-3 rounded-full">
                          <Zap className="text-ev-emerald" />
                        </div>
                        <div>
                          <h3 className="font-bold text-xl text-ev-dark">
                            {booking.bunkName}
                          </h3>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <User size={14} /> User ID: {booking.userId}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="bg-ev-dark text-ev-cyan px-4 py-1 rounded-full text-xs font-bold mb-2 inline-block">
                          SLOT #{booking.slotNumber}
                        </div>
                        <p className="text-xs text-gray-400 font-mono">
                          {new Date(booking.bookingDate).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                  {allBookings.length === 0 && (
                    <p className="text-center text-gray-500 py-10 font-medium italic">
                      No user bookings found in the database.
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
