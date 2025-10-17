import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Building,
  MapPin,
  Phone,
  Mail,
  LogOut,
  FileText,
  Droplet,
  Plus,
  Minus,
  Megaphone,
  Loader2,
} from "lucide-react";

export default function BankDashboard() {
  const { user, logout, setUser } = useAuth(); // 👈 add setUser here
  const navigate = useNavigate();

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

  // ✅ On load: redirect + load saved inventory
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    // Load user's existing inventory if available
    if (user.inventory) {
      setInventory(user.inventory);
    }
  }, [user, navigate]);

  const handleSignOut = async () => {
    logout();
    navigate("/");
  };

  const updateInventory = (type, delta) => {
    setInventory((prev) => ({
      ...prev,
      [type]: Math.max(0, (prev[type] || 0) + delta),
    }));
  };

  // ✅ Save inventory to backend and update local storage + context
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

      // ✅ Update local user and persist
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

  const handleAdvertise = () => {
    const message = encodeURIComponent(
      `📢 *Blood Donation Camp Alert!*\n\n${user.full_name} is organizing a blood donation camp.\n\n🏥 Location: ${user.address || "TBD"}\n📞 Contact: ${user.contact_number || "N/A"}\n\nJoin us in saving lives! ❤️💉`
    );
    const whatsappLink = `https://chat.whatsapp.com/F9rihf3zAs0HFHqFbjnpfk?text=${message}`;
    window.open(whatsappLink, "_blank");
  };

  // ✅ The actual JSX (UI) to render
  if (!user)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-lg">
        Loading your profile...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-50">
      {/* ---------- NAVBAR ---------- */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Building className="text-[#B71C1C] mr-2" size={28} />
              <span className="text-xl font-bold text-gray-900">
                Blood Bank Portal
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

      {/* ---------- MAIN CONTENT ---------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* ---------- HEADER ---------- */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-[#B71C1C] rounded-full flex items-center justify-center">
              <Building className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {user.full_name || "Blood Bank"}
              </h1>
              <p className="text-gray-600">Blood Bank Dashboard</p>
            </div>
          </div>

          {/* ---------- DETAILS GRID ---------- */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {/* LEFT SIDE: ORGANIZATION INFO */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Organization Information
              </h2>

              {[
                { icon: <Building />, label: "Organization Name", value: user.full_name },
                { icon: <FileText />, label: "License ID", value: user.license_id || "N/A" },
                { icon: <Building />, label: "Type", value: user.organization_type || "N/A" },
                { icon: <Mail />, label: "Email", value: user.email },
                { icon: <Phone />, label: "Contact Number", value: user.contact_number || "N/A" },
                { icon: <MapPin />, label: "Address", value: user.address || "N/A" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="text-[#B71C1C] mt-1">{item.icon}</div>
                  <div>
                    <p className="text-sm text-gray-600">{item.label}</p>
                    <p className="font-medium text-gray-900">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT SIDE: INVENTORY */}
            <div className="bg-red-50 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Inventory Overview
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {Object.keys(inventory).map((type) => (
                  <div
                    key={type}
                    className="bg-white rounded-lg p-3 text-center shadow-sm"
                  >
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
                      <p className="text-2xl font-bold text-[#B71C1C]">
                        {inventory[type]}
                      </p>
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
          </div>

          {/* ---------- ADVERT BUTTON ---------- */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleAdvertise}
              className="bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Megaphone size={20} /> Advertise Blood Donation Camp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
