import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Building, Droplet, ArrowLeft, Loader2 } from "lucide-react";

export default function TotalDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState([]);
  const [totalInventory, setTotalInventory] = useState({});

  // ✅ Fetch all user inventories from backend
  useEffect(() => {
    const fetchTotals = async () => {
      try {
        const res = await fetch("http://localhost:5000/getTotalInventory");
        const data = await res.json();
        if (data.success) {
          setUserData(data.users);
          setTotalInventory(data.totals);
        }
      } catch (err) {
        console.error("❌ Error fetching totals:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTotals();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-lg">
        <Loader2 className="animate-spin mr-2" /> Loading total data...
      </div>
    );

  const totalUnits = Object.values(totalInventory).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-50">
      {/* ---------- NAVBAR ---------- */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Building className="text-[#B71C1C] mr-2" size={28} />
              <span className="text-xl font-bold text-gray-900">
                Global Blood Inventory Overview
              </span>
            </div>
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft size={20} /> Back
            </button>
          </div>
        </div>
      </nav>

      {/* ---------- MAIN CONTENT ---------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Total Blood Stock Overview
          </h1>

          {/* ---------- TOTAL COUNT ---------- */}
          <div className="bg-red-100 rounded-xl p-4 mb-8 text-center">
            <p className="text-2xl font-bold text-[#B71C1C]">
              🩸 Total Units Available: {totalUnits}
            </p>
          </div>

          {/* ---------- BLOOD TYPE GRID ---------- */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.keys(totalInventory).map((type) => (
              <div
                key={type}
                className="bg-red-50 rounded-lg p-4 text-center shadow-sm"
              >
                <div className="flex justify-center gap-1 items-center mb-2">
                  <Droplet className="text-[#B71C1C]" size={16} />
                  <p className="font-bold text-gray-900">{type}</p>
                </div>
                <p className="text-2xl font-bold text-[#B71C1C]">
                  {totalInventory[type]}
                </p>
                <p className="text-xs text-gray-600">Units</p>
              </div>
            ))}
          </div>

          {/* ---------- USERS SUMMARY ---------- */}
          <h2 className="text-xl font-semibold text-gray-900 mt-10 mb-4">
            Registered Contributors
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg">
              <thead>
                <tr className="bg-red-100 text-left">
                  <th className="py-2 px-4 border-b">Name</th>
                  <th className="py-2 px-4 border-b">Email</th>
                  <th className="py-2 px-4 border-b">Role</th>
                  <th className="py-2 px-4 border-b">Total Units</th>
                </tr>
              </thead>
              <tbody>
                {userData.map((u) => (
                  <tr key={u.email} className="hover:bg-gray-50">
                    <td className="py-2 px-4 border-b">{u.full_name}</td>
                    <td className="py-2 px-4 border-b">{u.email}</td>
                    <td className="py-2 px-4 border-b capitalize">{u.role}</td>
                    <td className="py-2 px-4 border-b font-semibold">
                      {Object.values(u.inventory || {}).reduce((a, b) => a + b, 0)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
