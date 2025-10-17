import { useState, useEffect } from "react";
import { Loader2, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function EmergencyForm() {
  const navigate = useNavigate();
  const [pageLoading, setPageLoading] = useState(true);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    requesterName: "",
    phoneNumber: "",
    relation: "",
    bloodGroup: "",
    unitsNeeded: "",
    componentType: "Whole Blood",
    urgency: "Critical",
    hospitalName: "",
    hospitalAddress: "",
    notes: "",
    consentDonorVisibility: false,
    consentHospitalContact: false,
  });

  // Simulate initial loading screen
  useEffect(() => {
    const timer = setTimeout(() => setPageLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const message = `
🚨 *Emergency Blood Request* 🚨
--------------------------------
👤 *Requester:* ${formData.requesterName}
📞 *Contact:* ${formData.phoneNumber}
🤝 *Relation:* ${formData.relation || "N/A"}

🩸 *Blood Group:* ${formData.bloodGroup}
🧪 *Units Needed:* ${formData.unitsNeeded}
💉 *Component:* ${formData.componentType}
⚠️ *Urgency:* ${formData.urgency}

🏥 *Hospital:* ${formData.hospitalName}
📍 *Address:* ${formData.hospitalAddress}

📝 *Notes:* ${formData.notes || "None"}

✅ *Donor Visibility:* ${formData.consentDonorVisibility ? "Yes" : "No"}
✅ *Hospital Contact Allowed:* ${formData.consentHospitalContact ? "Yes" : "No"}

🔗 *Group Link:* https://chat.whatsapp.com/F9rihf3zAs0HFHqFbjnpfk
`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
      window.open(whatsappUrl, "_blank");

      alert("✅ WhatsApp message ready to send! Please share it in the group.");
    } catch (error) {
      console.error(error);
      alert("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Show loading screen
  if (pageLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50 to-white text-red-600">
        <Loader2 className="animate-spin mb-4" size={48} />
        <p className="text-lg font-semibold animate-pulse">
          Preparing Emergency Form...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-white p-6 bg-cover bg-center bg-fixed bg-[url('/formbg.jpeg')]">
      <div className="bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
          🚨 Emergency Blood Request
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* === Requester Info === */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Name
            </label>
            <input
              type="text"
              name="requesterName"
              value={formData.requesterName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Relationship to Patient
            </label>
            <input
              type="text"
              name="relation"
              value={formData.relation}
              onChange={handleChange}
              placeholder="Friend / Relative / Doctor"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          {/* === Patient & Blood Details === */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Blood Group
              </label>
              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">Select</option>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                  (bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Units Needed
              </label>
              <input
                type="number"
                name="unitsNeeded"
                min="1"
                value={formData.unitsNeeded}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Type of Component
            </label>
            <select
              name="componentType"
              value={formData.componentType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option>Whole Blood</option>
              <option>Plasma</option>
              <option>Platelets</option>
              <option>RBC</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Urgency
            </label>
            <select
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option>Critical</option>
              <option>High</option>
              <option>Normal</option>
            </select>
          </div>

          {/* === Hospital Info === */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hospital Name
            </label>
            <input
              type="text"
              name="hospitalName"
              value={formData.hospitalName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hospital Address
            </label>
            <textarea
              name="hospitalAddress"
              value={formData.hospitalAddress}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            ></textarea>
          </div>

          {/* === Consents === */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="consentDonorVisibility"
                checked={formData.consentDonorVisibility}
                onChange={handleChange}
              />
              <span className="text-gray-700 text-sm">
                Allow my request to be visible to nearby donors
              </span>
            </label>

            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="consentHospitalContact"
                checked={formData.consentHospitalContact}
                onChange={handleChange}
              />
              <span className="text-gray-700 text-sm">
                Allow hospitals or blood banks to contact me
              </span>
            </label>
          </div>

          {/* === Notes === */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Additional Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Any extra details (e.g., ongoing surgery, accident details)"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            ></textarea>
          </div>

          {/* === Submit Button === */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-500 transition-colors disabled:opacity-50 flex items-center justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2" size={20} /> Preparing...
              </>
            ) : (
              <>
                <MessageCircle className="mr-2" size={20} /> Send via WhatsApp
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full mt-3 border border-red-600 text-red-600 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors"
          >
            ← Back to Homepage
          </button>
        </form>
      </div>
    </div>
  );
}
