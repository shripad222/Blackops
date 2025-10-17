import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Droplet,
  User,
  MapPin,
  Phone,
  Mail,
  LogOut,
  MessageCircle,
} from "lucide-react";

export default function DonorDashboard() {
  const { user, logout, updateUserStatus } = useAuth(); // ✅ assuming updateUserStatus exists in your context
  const navigate = useNavigate();

  const [isActive, setIsActive] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user?.is_active !== undefined) {
      setIsActive(user.is_active);
    }
  }, [user]);

  const handleSignOut = async () => {
    logout();
    navigate("/");
  };

  const toggleStatus = async () => {
    setSaving(true);
    try {
      const newStatus = !isActive;
      setIsActive(newStatus);

      // ✅ Update in backend / database
      await updateUserStatus(user._id, newStatus);

    } catch (err) {
      console.error("Failed to update status:", err);
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <p className="text-center mt-10">Loading your profile...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-50">
      {/* ✅ NAVBAR */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Droplet className="text-[#B71C1C] mr-2" size={28} />
              <span className="text-xl font-bold text-gray-900">
                Blood Donor Portal
              </span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://chat.whatsapp.com/F9rihf3zAs0HFHqFbjnpfk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow transition"
              >
                <MessageCircle size={18} />
                Join WhatsApp Group
              </a>

              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut size={20} />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ✅ Dashboard Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-[#B71C1C] rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  {user.blood_type || "O+"}
                </span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Welcome, {user.full_name || "Donor"}
                </h1>
                <p className="text-gray-600">Donor Dashboard</p>
              </div>
            </div>

            {/* ✅ Status Toggle */}
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700">
                {isActive ? "Active" : "Inactive"}
              </span>
              <button
                onClick={toggleStatus}
                disabled={saving}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isActive ? "bg-emerald-500" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isActive ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Info + Stats */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {/* Personal Info */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Your Information
              </h2>

              <InfoItem icon={<User />} label="Full Name" value={user.full_name} />
              <InfoItem icon={<Droplet />} label="Blood Type" value={user.blood_type} />
              <InfoItem
                icon={<User />}
                label="Age & Gender"
                value={`${user.age || "N/A"} years, ${user.gender || "N/A"}`}
              />
              <InfoItem icon={<Mail />} label="Email" value={user.email} />
              <InfoItem
                icon={<Phone />}
                label="Contact Number"
                value={user.contact_number || "N/A"}
              />
              <InfoItem
                icon={<MapPin />}
                label="Address"
                value={user.address || "N/A"}
              />
            </div>

            {/* Stats */}
            <div className="bg-red-50 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Quick Stats
              </h2>
              <div className="space-y-4">
                <StatCard title="Total Donations" value="0" />
                <StatCard
                  title="Current Status"
                  value={isActive ? "Active" : "Inactive"}
                />
                <StatCard title="Lives Saved" value="0" />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-gray-900 mb-2">
              Thank you for being a hero!
            </h3>
            <p className="text-sm text-gray-700">
              Your willingness to donate blood can save lives. Keep your profile
              updated and respond to donation requests when possible.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ✅ Reusable Components */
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
