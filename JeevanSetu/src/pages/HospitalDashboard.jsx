import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  LogOut,
  FileText,
  Droplet,
  Plus,
  Minus,
  Loader2,
  X,
} from "lucide-react";

export default function HospitalDashboard() {
  const { user, logout, setUser } = useAuth();
  const navigate = useNavigate();

  // 🩸 Inventory state
  const [inventory, setInventory] = useState({
    "A+": 0,
    "A-": 0,
    "B+": 0,
    "B-": 0,
    "AB+": 0,
    "AB-": 0,
    "O+": 0,
    "O-": 0,
  });
  const [saving, setSaving] = useState(false);

  // 🔧 Modal states
  const [showForm, setShowForm] = useState(false);
  const [showDonors, setShowDonors] = useState(false);
  const [loadingDonors, setLoadingDonors] = useState(false);
  const [donors, setDonors] = useState([]);

  // 📝 Blood request form
  const [formData, setFormData] = useState({
    bloodType: "",
    location: "",
    donationPoint: "",
  });

  // ✅ Load user + redirect + inventory
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (user.inventory) {
      setInventory(user.inventory);
    }
  }, [user, navigate]);

  // ✅ Logout
  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  // ✅ Update local inventory UI
  const updateInventory = (type, delta) => {
    setInventory((prev) => ({
      ...prev,
      [type]: Math.max(0, (prev[type] || 0) + delta),
    }));
  };

  // ✅ Save inventory to backend
  const handleSaveInventory = async () => {
    setSaving(true);
    try {
      const response = await fetch("http://localhost:5000/updateInventory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, inventory }),
      });

      const data = await response.json();
      if (!data.success) throw new Error(data.message || "Failed to update inventory");

      const updatedUser = { ...user, inventory };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      alert("✅ Inventory updated successfully!");
    } catch (error) {
      alert("❌ Error saving inventory: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  // ✅ Submit blood request
  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    const { bloodType, location, donationPoint } = formData;

    const message = encodeURIComponent(
      `🩸 *URGENT BLOOD REQUEST* 🩸\n\nHospital: ${user.full_name}\nType Needed: ${bloodType}\nLocation: ${location}\nDonation Point: ${donationPoint}\nContact: ${user.contact_number || "N/A"}`
    );

    const whatsappLink = `https://wa.me/?text=${message}`;

    // optional: log to backend
    await fetch("http://localhost:5000/request-blood", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bloodType, location, donationPoint, hospitalId: user._id }),
    });

    // open group chat and message link
    window.open("https://chat.whatsapp.com/F9rihf3zAs0HFHqFbjnpfk", "_blank");
    window.open(whatsappLink, "_blank");

    setShowForm(false);
  };

  // ✅ Fetch active donors
  const fetchActiveDonors = async () => {
    setLoadingDonors(true);
    try {
      const res = await fetch("http://localhost:5000/donors/active");
      const data = await res.json();
      setDonors(data);
    } catch (err) {
      console.error("Failed to fetch donors", err);
    } finally {
      setLoadingDonors(false);
    }
  };

  const openDonors = async () => {
    setShowDonors(true);
    await fetchActiveDonors();
  };

  if (!user) {
    return <p className="text-center mt-10">Loading your profile...</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-50 relative overflow-hidden">
      {/* 🌐 Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Building2 className="text-[#B71C1C] mr-2" size={28} />
              <span className="text-xl font-bold text-gray-900">
                Hospital Portal
              </span>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut size={20} />
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* 🏥 Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-[#B71C1C] rounded-full flex items-center justify-center">
              <Building2 className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {user.full_name}
              </h1>
              <p className="text-gray-600">Hospital Dashboard</p>
            </div>
          </div>

          {/* Info + Stats */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {/* Organization Info */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Organization Information
              </h2>
              <InfoItem icon={<Building2 />} label="Organization" value={user.full_name} />
              <InfoItem icon={<FileText />} label="License ID" value={user.license_id || "N/A"} />
              <InfoItem icon={<Mail />} label="Email" value={user.email} />
              <InfoItem icon={<Phone />} label="Phone" value={user.contact_number || "N/A"} />
              <InfoItem icon={<MapPin />} label="Address" value={user.address || "N/A"} />
            </div>

            {/* Quick Stats */}
            <div className="bg-red-50 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Quick Stats
              </h2>
              <StatCard title="Active Requests" value="0" />
              <StatCard title="Fulfilled Requests" value="0" />
              <StatCard title="Total Units Received" value="0" />
            </div>
          </div>

          {/* Inventory Section */}
          <div className="bg-red-50 rounded-xl p-6 mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Inventory Overview
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.keys(inventory).map((type) => (
                <div key={type} className="bg-white rounded-lg p-3 text-center shadow-sm">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Droplet className="text-[#B71C1C]" size={16} />
                    <p className="font-bold text-gray-900">{type}</p>
                  </div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <button
                      onClick={() => updateInventory(type, -1)}
                      className="bg-gray-100 p-1 rounded hover:bg-gray-200"
                    >
                      <Minus size={16} />
                    </button>
                    <p className="text-2xl font-bold text-[#B71C1C]">{inventory[type]}</p>
                    <button
                      onClick={() => updateInventory(type, 1)}
                      className="bg-gray-100 p-1 rounded hover:bg-gray-200"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-600">Units</p>
                </div>
              ))}
            </div>

            <button
              onClick={handleSaveInventory}
              disabled={saving}
              className="w-full mt-4 bg-[#B71C1C] text-white py-2 rounded-lg font-semibold hover:bg-[#8B0000] transition-colors flex items-center justify-center gap-2"
            >
              {saving ? <Loader2 className="animate-spin" size={20} /> : "💾 Save Changes"}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <button
              onClick={() => setShowForm(true)}
              className="bg-[#B71C1C] text-white py-4 rounded-lg font-semibold hover:bg-[#8B0000] transition-colors"
            >
              Request Blood
            </button>
            <button
              onClick={openDonors}
              className="bg-gray-100 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
            >
              View Available Donors
            </button>
          </div>
        </div>
      </div>

      {/* 🧾 Request Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
            <h2 className="text-2xl font-bold text-[#B71C1C] mb-4">Request Blood</h2>

            <form onSubmit={handleRequestSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Blood Type (e.g. O+)"
                value={formData.bloodType}
                onChange={(e) => setFormData({ ...formData, bloodType: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
                required
              />
              <input
                type="text"
                placeholder="Donation Point / Hospital"
                value={formData.donationPoint}
                onChange={(e) => setFormData({ ...formData, donationPoint: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
                required
              />
              <button
                type="submit"
                className="bg-[#B71C1C] text-white w-full py-2 rounded-lg hover:bg-[#8B0000] transition-colors"
              >
                Send Request
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 👥 Donors Overlay */}
      {showDonors && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-2xl relative max-h-[80vh] overflow-y-auto">
            <button
              onClick={() => setShowDonors(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
            <h2 className="text-2xl font-bold text-[#B71C1C] mb-4">Active Donors</h2>
            {loadingDonors ? (
              <div className="flex justify-center py-8">
                <Loader2 className="animate-spin text-[#B71C1C]" size={24} />
              </div>
            ) : donors.length > 0 ? (
              <ul className="space-y-3">
                {donors.map((d) => (
                  <li
                    key={d._id}
                    className="border rounded-lg p-4 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold">{d.full_name}</p>
                      <p className="text-sm text-gray-600">
                        {d.age} yrs • {d.gender}
                      </p>
                      <p className="text-sm text-gray-600">{d.contact_number}</p>
                    </div>
                    <div className="text-xl font-bold text-[#B71C1C]">
                      {d.blood_type}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-gray-600 py-6">
                No active donors available right now.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* 🧩 Reusable Components */
const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="text-[#B71C1C] mt-1">{icon}</div>
    <div>
      <p className="text-sm text-gray-600">{label}</p>
      <p className="font-medium text-gray-900">{value}</p>
    </div>
  </div>
);

const StatCard = ({ title, value }) => (
  <div className="bg-white rounded-lg p-4">
    <p className="text-2xl font-bold text-[#B71C1C]">{value}</p>
    <p className="text-sm text-gray-600">{title}</p>
  </div>
);
