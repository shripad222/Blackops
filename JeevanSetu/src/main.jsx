import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import DonorDashboard from "./pages/DonorDashboard";
import BankDashboard from "./pages/BankDashboard";
import HospitalDashboard from "./pages/HospitalDashboard";
import { AuthProvider } from "./contexts/AuthContext";
import "./index.css";
import TotalDashboard from "./pages/TotalDashboard";
import EmergencyForm from "./components/EmergencyForm";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/donor-dashboard" element={<DonorDashboard />} />
          <Route path="/bank-dashboard" element={<BankDashboard />} />
          <Route path="/hospital-dashboard" element={<HospitalDashboard />} />
          <Route path="/emergency-form" element={<EmergencyForm />} />
<Route path="/total-dashboard" element={<TotalDashboard />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);
