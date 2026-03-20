import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./components/pages/LoginPage.jsx";
import FeedPage from "./components/pages/FeedPage.jsx";
import MerchantDashboardPage from "./components/pages/MerchantDashboardPage.jsx";
import AdminGravityPage from "./components/pages/AdminGravityPage.jsx";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/merchant" element={<MerchantDashboardPage />} />
        <Route path="/admin/gravity" element={<AdminGravityPage />} />
        <Route path="*" element={<Navigate to="/feed" />} />
      </Routes>
    </BrowserRouter>
  );
}
