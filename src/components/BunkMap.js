"use client";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// 1. Fix for missing Leaflet marker icons in Next.js
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function BunkMap({ bunks, centerLat, centerLng }) {
  // 2. Add mounted state
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 3. Prevent rendering the map until the component is fully mounted
  if (!mounted) {
    return (
      <div className="h-full w-full bg-gray-100 animate-pulse rounded-2xl flex items-center justify-center font-bold text-gray-400">
        Loading Map...
      </div>
    );
  }

  // Ensure we have valid coordinates, fallback to a default if not
  const lat = centerLat || 20.5937; // Default to India roughly
  const lng = centerLng || 78.9629;

  return (
    <MapContainer
      center={[lat, lng]}
      zoom={13}
      style={{ height: "100%", width: "100%", zIndex: 10 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {bunks &&
        bunks.map((bunk) => (
          <Marker key={bunk._id} position={[bunk.lat, bunk.lng]}>
            <Popup>
              <strong>{bunk.name}</strong>
              <br />
              {bunk.address}
            </Popup>
          </Marker>
        ))}
    </MapContainer>
  );
}
