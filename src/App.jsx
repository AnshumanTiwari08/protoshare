import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import MarketplacePage from './pages/MarketplacePage';
import EquipmentDetailPage from './pages/EquipmentDetailPage';
import EquipmentFormPage from './pages/EquipmentFormPage';
import BorrowingPage from './pages/BorrowingPage';
import CampusConnectPage from './pages/CampusConnectPage';
import InstitutionDetailPage from './pages/InstitutionDetailPage';
import PartnershipsPage from './pages/PartnershipsPage';
import CreatePartnershipPage from './pages/CreatePartnershipPage';
import GroupsPage from './pages/GroupsPage';
import GroupDetailPage from './pages/GroupDetailPage';
import RegisterGroupPage from './pages/RegisterGroupPage';
import WorkshopsPage from './pages/WorkshopsPage';
import WorkshopDetailPage from './pages/WorkshopDetailPage';
import NotificationsPage from './pages/NotificationsPage';
import MessagesPage from './pages/MessagesPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';
import { AboutPage, FAQPage, ContactPage, TermsPage, PrivacyPage } from './pages/InfoPages';

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />

                <Route path="/marketplace" element={<MarketplacePage />} />
                <Route path="/marketplace/:id" element={<EquipmentDetailPage />} />

                <Route path="/campus" element={<CampusConnectPage />} />
                <Route path="/campus/institutions/:id" element={<InstitutionDetailPage />} />
                <Route path="/campus/partnerships" element={<PartnershipsPage />} />

                <Route path="/groups" element={<GroupsPage />} />
                <Route path="/groups/:id" element={<GroupDetailPage />} />

                <Route path="/workshops" element={<WorkshopsPage />} />
                <Route path="/workshops/:id" element={<WorkshopDetailPage />} />

                <Route path="/about" element={<AboutPage />} />
                <Route path="/faq" element={<FAQPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />

                {/* Protected Routes */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/equipment/new"
                  element={
                    <ProtectedRoute>
                      <EquipmentFormPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/equipment/:id/edit"
                  element={
                    <ProtectedRoute>
                      <EquipmentFormPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/borrowing"
                  element={
                    <ProtectedRoute>
                      <BorrowingPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/campus/partnerships/new"
                  element={
                    <ProtectedRoute>
                      <CreatePartnershipPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/groups/new"
                  element={
                    <ProtectedRoute>
                      <RegisterGroupPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/notifications"
                  element={
                    <ProtectedRoute>
                      <NotificationsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/messages"
                  element={
                    <ProtectedRoute>
                      <MessagesPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <ProfilePage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminPage />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
          <Toaster position="top-right" />
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}
