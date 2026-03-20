// ============================================================================
// 💎 Core4.AI – App.jsx (CLEAN ARCHITECTURE v2026)
// Demand → Campaign → Control Room Routing Fixed
// ============================================================================

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Layout
import CoreLayout from "@/components/layout/CoreLayout.jsx";
import MerchantLayout from "@/components/pages/merchant/MerchantLayout.jsx";

// Auth (pass-through for now)
import RequireAuth from "@/components/auth/RequireAuth";

// 🔬 DCT
import DCTLab from "@/components/pages/dct/DCTLab";

// General
import ChooseSegment from "@/components/pages/ChooseSegment";

// Buyer
import BuyerFeed from "@/components/pages/buyer/BuyerFeed";
import BuyerDashboard from "@/components/pages/buyer/BuyerDashboard";
import BuyerProduct from "@/components/pages/buyer/BuyerProduct";
import BuyerCheckout from "@/components/pages/buyer/BuyerCheckout";
import BuyerSuccess from "@/components/pages/buyer/BuyerSuccess";
import MarketFeed from "@/components/pages/buyer/MarketFeed";
import CampaignPage from "@/components/pages/buyer/CampaignPage";

// Merchant
import MerchantEntry from "@/components/pages/merchant/MerchantEntry";
import MerchantDashboard from "@/components/pages/merchant/MerchantDashboard";
import MerchantDemandSignals from "@/components/pages/merchant/MerchantDemandSignals";

// Product
import ProductCenter from "@/components/pages/merchant/ProductCenter";
import ProductView from "@/components/pages/merchant/ProductView";
import ProductEdit from "@/components/pages/merchant/ProductEdit";
import AddProductWizard from "@/components/pages/merchant/AddProductWizard";

// Pricing / Creative
import PricingCenter from "@/components/pages/merchant/PricingCenter";
import CreativeCenter from "@/components/pages/merchant/CreativeCenter";

// Campaign (🔥 FIXED)
import CampaignCenter from "@/components/pages/merchant/CampaignCenter";
import CampaignBuilder from "@/components/pages/merchant/CampaignBuilder";
import MerchantCampaignDetail from "@/components/pages/merchant/MerchantCampaignDetail";

// Other Merchant
import OfferCenter from "@/components/pages/merchant/OfferCenter";
import EarningsCenter from "@/components/pages/merchant/EarningsCenter";
import AnalyticsCenter from "@/components/pages/merchant/AnalyticsCenter";
import MITMarketInsights from "@/components/pages/merchant/MITMarketInsights";

export default function App() {
  return (
    <Routes>

      {/* ========================================================== */}
      {/* DEFAULT */}
      {/* ========================================================== */}
      <Route path="/" element={<Navigate to="/markets" replace />} />

      {/* ========================================================== */}
      {/* DCT LAB */}
      {/* ========================================================== */}
      <Route
        path="/dct-lab"
        element={
          <CoreLayout>
            <DCTLab />
          </CoreLayout>
        }
      />

      {/* ========================================================== */}
      {/* PUBLIC */}
      {/* ========================================================== */}
      <Route
        path="/segment"
        element={
          <CoreLayout>
            <ChooseSegment />
          </CoreLayout>
        }
      />

      {/* ========================================================== */}
      {/* BUYER */}
      {/* ========================================================== */}
      <Route path="/buyer/feed" element={<CoreLayout><BuyerFeed /></CoreLayout>} />
      <Route path="/buyer/dashboard" element={<CoreLayout><BuyerDashboard /></CoreLayout>} />
      <Route path="/buyer/product/:id" element={<CoreLayout><BuyerProduct /></CoreLayout>} />
      <Route path="/buyer/checkout/:id" element={<CoreLayout><BuyerCheckout /></CoreLayout>} />
      <Route path="/buyer/success" element={<CoreLayout><BuyerSuccess /></CoreLayout>} />

      {/* Markets */}
      <Route path="/markets" element={<CoreLayout><MarketFeed /></CoreLayout>} />

      {/* Campaign (Buyer side) */}
      <Route
        path="/campaign/:id"
        element={
          <CoreLayout>
            <CampaignPage />
          </CoreLayout>
        }
      />

      {/* ========================================================== */}
      {/* MERCHANT */}
      {/* ========================================================== */}

      {/* Entry */}
      <Route path="/merchant" element={<MerchantEntry />} />

      {/* Merchant OS */}
      <Route path="/merchant/*" element={<MerchantLayout />}>

        {/* Dashboard */}
        <Route index element={<MerchantDashboard />} />
        <Route path="dashboard" element={<MerchantDashboard />} />

        {/* Demand */}
        <Route path="demand-signals" element={<MerchantDemandSignals />} />

        {/* Products */}
        <Route path="products" element={<ProductCenter />} />
        <Route path="products/:id" element={<ProductView />} />
        <Route path="products/:id/edit" element={<ProductEdit />} />
        <Route path="add-product" element={<AddProductWizard />} />

        {/* Pricing */}
        <Route path="pricing/:productId" element={<PricingCenter />} />

        {/* Creative */}
        <Route path="creative" element={<CreativeCenter />} />

        {/* ====================================================== */}
        {/* 🚀 CAMPAIGNS (FIXED ARCHITECTURE) */}
        {/* ====================================================== */}

        {/* Campaign list */}
        <Route path="campaigns" element={<CampaignCenter />} />

        {/* Create campaign */}
        <Route path="campaigns/new" element={<CampaignBuilder />} />

        {/* 🔥 Campaign Control Room */}
        <Route path="campaigns/:id" element={<MerchantCampaignDetail />} />

        {/* ====================================================== */}

        {/* Offers */}
        <Route path="offers" element={<OfferCenter />} />

        {/* Earnings */}
        <Route path="earnings" element={<EarningsCenter />} />

        {/* Analytics */}
        <Route path="analytics" element={<AnalyticsCenter />} />

        {/* Market Insights */}
        <Route path="market-insights/:id" element={<MITMarketInsights />} />

      </Route>

      {/* ========================================================== */}
      {/* FALLBACK */}
      {/* ========================================================== */}
      <Route path="*" element={<Navigate to="/markets" replace />} />

    </Routes>
  );
}