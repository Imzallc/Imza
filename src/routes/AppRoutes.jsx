import React from "react";

import { Routes, Route, Navigate } from "react-router-dom";

import NotFound from "../pages/NotFound";
import Home from "../Pages/Home";
import MainLayout from "../layout/MainLayout";
import { Services } from "../Pages/Services";
import { About } from "../Pages/About";
import { Projects } from "../Pages/Projects";
import Contact from "../Pages/Contact";
import { OurTeam } from "../Pages/OurTeam";
import Gallery from "../Pages/Gallery";
import { PrivacyPolicy } from "../Pages/PrivacyPolicy";
import { TermsandConditions } from "../Pages/TermsandConditions";
import { TeamDetails } from "../Pages/TeamDetails";
import Careers from "../Pages/Careers";
import { ServiceDetails } from "../Pages/ServiceDetails";
import { ProjectDetails, PropertyDetails } from "../Pages/PropertyDetails";
import ReellyPropertiesDemo from "../Pages/ReellyPropertiesDemo";
import ReellyPropertyDetails from "../Pages/ReellyPropertyDetails";

// Admin imports
import { AuthProvider } from "../admin/context/AuthContext";
import ProtectedRoute from "../admin/components/ProtectedRoute";
import AdminLayout from "../admin/components/AdminLayout";
import Login from "../admin/pages/Login";
import Dashboard from "../admin/pages/Dashboard";
import PropertiesList from "../admin/pages/Properties/PropertiesList";
import AddProperty from "../admin/pages/Properties/AddProperty";
import EditProperty from "../admin/pages/Properties/EditProperty";
import InquiriesList from "../admin/pages/Inquiries/InquiriesList";
import ServicesList from "../admin/pages/Services/ServicesList";
import AddService from "../admin/pages/Services/AddService";
import EditService from "../admin/pages/Services/EditService";
import TeamList from "../admin/pages/Team/TeamList";
import AddTeamMember from "../admin/pages/Team/AddTeamMember";
import EditTeamMember from "../admin/pages/Team/EditTeamMember";
import JobsList from "../admin/pages/Jobs/JobsList";
import AddJob from "../admin/pages/Jobs/AddJob";
import EditJob from "../admin/pages/Jobs/EditJob";
import JobApplications from "../admin/pages/Jobs/JobApplications";
import GalleryList from "../admin/pages/Gallery/GalleryList";

export default function AppRoutes() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes - Main Website */}
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route
            path="/terms-and-conditions"
            element={<TermsandConditions />}
          />
          <Route path="/team-details/:id" element={<TeamDetails />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/service-details/:id" element={<ServiceDetails />} />
          <Route path="/project-details/:id" element={<ProjectDetails />} />
          <Route path="/reelly-demo" element={<ReellyPropertiesDemo />} />
          <Route
            path="/reelly-project/:id"
            element={<ReellyPropertyDetails />}
          />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<Login />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="properties" element={<PropertiesList />} />
          <Route path="properties/add" element={<AddProperty />} />
          <Route path="properties/edit/:id" element={<EditProperty />} />
          <Route path="inquiries" element={<InquiriesList />} />
          <Route path="services" element={<ServicesList />} />
          <Route path="services/add" element={<AddService />} />
          <Route path="services/edit/:id" element={<EditService />} />
          <Route path="team" element={<TeamList />} />
          <Route path="team/add" element={<AddTeamMember />} />
          <Route path="team/edit/:id" element={<EditTeamMember />} />
          <Route path="jobs" element={<JobsList />} />
          <Route path="jobs/add" element={<AddJob />} />
          <Route path="jobs/edit/:id" element={<EditJob />} />
          <Route path="jobs/applications" element={<JobApplications />} />
          <Route path="gallery" element={<GalleryList />} />
        </Route>

        {/* 🚫 404 page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}
