import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AuthProvider } from "./contexts/AuthContext";
import "./styles/global-responsive.css";
import "./styles/responsive-fixes.css";
import HomePage from "./components/Homepage"; // Default home
import LoginPage from "./components/Loginpage";
import SignupPage from "./components/SignupPage";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import BuyerDashboard from "./components/BuyerDashboard";
import SellerDashboard from "./components/SellerDashboard";
import Navbar from "./components/Navbar";

import AuthDemo from "./components/AuthDemo"; // Add AuthDemo import
import AuthTest from "./components/AuthTest"; // Add AuthTest import
import FirebaseTest from "./components/FirebaseTest"; // Add FirebaseTest import
import AccountRecovery from "./components/AccountRecovery"; // Add AccountRecovery import
import AccountSetup from "./components/AccountSetup"; // Add AccountSetup import
import MainAdminSetup from "./components/MainAdminSetup"; // Add MainAdminSetup import
import SellerApprovalSystem from "./components/SellerApprovalSystem"; // Add SellerApprovalSystem import
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute"; // Add AdminProtectedRoute import
import AddListing from "./components/AddListing"; // Add AddListing import
import FloatingAddButton from "./components/FloatingAddButton"; // Add FloatingAddButton import
import AddListingTest from "./components/AddListingTest"; // Add AddListingTest import
import AddListingDemo from "./components/AddListingDemo"; // Add AddListingDemo import
import ForgotPassword from "./components/ForgotPassword"; // Add ForgotPassword import

// Pages
import Home from "./pages/Home"; 
import Buy from "./pages/Buypage";
import Rent from "./pages/Rentpage";
import Sell from "./pages/Sellpage";
import Properties from "./pages/Properties";
import Gallery from "./pages/Gallery";
import Blog from "./pages/Blogs";
import ContactUs from "./pages/Contact";

// Property sub-pages
import IndependentVillas from "./pages/independentvillas";
import Commercial from "./pages/Commercial";
import Residential from "./pages/Residential";
import GatedCommunity from "./pages/Gatedcommunity";

// Home Loans and Interiors pages
import HomeLoans from "./pages/HomeLoans";
import HomeInteriors from "./pages/HomeInteriors";
import FinancialServices from "./pages/FinancialServices";
import ElectricityPackages from "./pages/ElectricityPackages";
import ProfessionalMovers from "./pages/ProfessionalMovers";
import Profile from "./pages/Profile";

// Layout without Sidebar
function LayoutWithSidebar({ children }) {
  return (
    <div style={{ padding: "20px" }}>{children}</div>
  );
}

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <Navbar />
          <FloatingAddButton />
          <Routes>
        {/* Default homepage */}
        <Route path="/" element={<HomePage />} />
        
        {/* Authentication Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={
          <AdminProtectedRoute>
            <AdminDashboard />
          </AdminProtectedRoute>
        } />
        <Route path="/buyer-dashboard" element={
          <ProtectedRoute allowedRoles={['buyer']}>
            <BuyerDashboard />
          </ProtectedRoute>
        } />
        <Route path="/seller-dashboard" element={
          <ProtectedRoute allowedRoles={['seller']}>
            <SellerDashboard />
          </ProtectedRoute>
        } />
        <Route path="/auth-demo" element={<AuthDemo />} /> {/* Add AuthDemo route */}
        <Route path="/auth-test" element={<AuthTest />} /> {/* Add AuthTest route */}
        <Route path="/firebase-test" element={<FirebaseTest />} /> {/* Add FirebaseTest route */}
        <Route path="/account-recovery" element={<AccountRecovery />} /> {/* Add AccountRecovery route */}
        <Route path="/forgot-password" element={<ForgotPassword />} /> {/* Add ForgotPassword route */}
        <Route path="/account-setup" element={<AccountSetup />} /> {/* Add AccountSetup route */}
        <Route path="/main-admin-setup" element={<MainAdminSetup />} /> {/* Add MainAdminSetup route */}
        <Route path="/seller-approval" element={
          <AdminProtectedRoute>
            <SellerApprovalSystem />
          </AdminProtectedRoute>
        } /> {/* Add SellerApprovalSystem route */}
        
        {/* Main Pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/rent" element={<Rent />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/properties" element={<LayoutWithSidebar><Properties /></LayoutWithSidebar>} />
        <Route path="/properties/*" element={<LayoutWithSidebar><Properties /></LayoutWithSidebar>} />
        <Route path="/financial-services" element={<FinancialServices />} />
        <Route path="/electricity-packages" element={<ElectricityPackages />} />
        <Route path="/professional-movers" element={<ProfessionalMovers />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact-us" element={<ContactUs />} />

        {/* Properties Dropdown Pages */}
        <Route path="/independent-villas" element={<LayoutWithSidebar><IndependentVillas /></LayoutWithSidebar>} />
        <Route path="/commercial" element={<LayoutWithSidebar><Commercial /></LayoutWithSidebar>} />
        <Route path="/residential" element={<LayoutWithSidebar><Residential /></LayoutWithSidebar>} />
        <Route path="/gated-community" element={<LayoutWithSidebar><GatedCommunity /></LayoutWithSidebar>} />

        {/* Home Loans Pages */}
        <Route path="/home-loans" element={<LayoutWithSidebar><HomeLoans /></LayoutWithSidebar>} />
        <Route path="/home-loans/personal" element={<LayoutWithSidebar><HomeLoans /></LayoutWithSidebar>} />
        <Route path="/home-loans/business" element={<LayoutWithSidebar><HomeLoans /></LayoutWithSidebar>} />
        <Route path="/home-loans/construction" element={<LayoutWithSidebar><HomeLoans /></LayoutWithSidebar>} />
        <Route path="/home-loans/refinance" element={<LayoutWithSidebar><HomeLoans /></LayoutWithSidebar>} />

        {/* Home Interiors Pages */}
        <Route path="/interiors" element={<LayoutWithSidebar><HomeInteriors /></LayoutWithSidebar>} />
        <Route path="/interiors/design" element={<LayoutWithSidebar><HomeInteriors /></LayoutWithSidebar>} />
        <Route path="/interiors/renovation" element={<LayoutWithSidebar><HomeInteriors /></LayoutWithSidebar>} />
        <Route path="/interiors/furniture" element={<LayoutWithSidebar><HomeInteriors /></LayoutWithSidebar>} />
        <Route path="/interiors/consultation" element={<LayoutWithSidebar><HomeInteriors /></LayoutWithSidebar>} />

        {/* Profile Page */}
        <Route path="/profile" element={
          <ProtectedRoute allowedRoles={['admin', 'buyer', 'seller']}>
            <Profile />
          </ProtectedRoute>
        } />

        {/* Add Listing Page */}
        <Route path="/add-listing" element={
          <ProtectedRoute allowedRoles={['admin', 'seller']}>
            <LayoutWithSidebar>
              <AddListingPage />
            </LayoutWithSidebar>
          </ProtectedRoute>
        } />

        {/* Add Listing Test Page */}
        <Route path="/test-add-listing" element={<AddListingTest />} />

        {/* Add Listing Demo Page */}
        <Route path="/add-listing-demo" element={<AddListingDemo />} />
              </Routes>
      </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

// Add Listing Page Component
function AddListingPage() {
  const [showAddListing, setShowAddListing] = React.useState(true);

  const handleClose = () => {
    setShowAddListing(false);
    // Navigate back to properties page
    window.history.back();
  };

  const handleSuccess = (newProperty) => {
    // Show success message and redirect
    alert('Property created successfully!');
    window.location.href = '/properties';
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ color: '#2c3e50', marginBottom: '10px' }}>Add New Property Listing</h1>
        <p style={{ color: '#7f8c8d' }}>Fill out the form below to add your property to our listings.</p>
      </div>
      
      {showAddListing && (
        <AddListing
          onClose={handleClose}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  );
}

export default App;
