import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { ToastContainer } from './components/ToastContainer';

import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { InventoryPage } from './pages/InventoryPage';
import { PredictionPage } from './pages/PredictionPage';
import { WasteTrackingPage } from './pages/WasteTrackingPage';
import { RedistributionPage } from './pages/RedistributionPage';
import { NgoPortalPage } from './pages/NgoPortalPage';
import { ProcessingUnitPage } from './pages/ProcessingUnitPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { KitchensPage } from './pages/KitchensPage';
import { VolunteersPage } from './pages/VolunteersPage';
import { AlertsPage } from './pages/AlertsPage';
import { SettingsPage } from './pages/SettingsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <Routes>
          {/* Full-bleed stunning Landing Page (1/13) with quick entry into all 13 pages */}
          <Route path="/" element={<LandingPage />} />

          {/* Platform Pages inside shared Dashboard Layout Shell (2-13) */}
          <Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />
          <Route path="/inventory" element={<Layout><InventoryPage /></Layout>} />
          <Route path="/prediction" element={<Layout><PredictionPage /></Layout>} />
          <Route path="/waste-tracking" element={<Layout><WasteTrackingPage /></Layout>} />
          <Route path="/redistribution" element={<Layout><RedistributionPage /></Layout>} />
          <Route path="/ngo-portal" element={<Layout><NgoPortalPage /></Layout>} />
          <Route path="/processing-unit" element={<Layout><ProcessingUnitPage /></Layout>} />
          <Route path="/analytics" element={<Layout><AnalyticsPage /></Layout>} />
          <Route path="/kitchens" element={<Layout><KitchensPage /></Layout>} />
          <Route path="/volunteers" element={<Layout><VolunteersPage /></Layout>} />
          <Route path="/alerts" element={<Layout><AlertsPage /></Layout>} />
          <Route path="/settings" element={<Layout><SettingsPage /></Layout>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}
