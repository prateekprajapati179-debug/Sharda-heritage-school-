/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SchoolProvider, useSchool } from './context/SchoolContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { FacultyPage } from './pages/FacultyPage';
import { NoticesPage } from './pages/NoticesPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

import { EcosystemProvider } from './context/EcosystemContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { SchoolAssistantDrawer } from './components/SchoolAssistantDrawer';
import { AccessibilityDrawer } from './components/AccessibilityDrawer';

const AppShell: React.FC = () => {
  const { route } = useSchool();

  if (route === 'admin') {
    return (
      <>
        <AdminDashboardPage />
        <GlobalSearchModal />
        <SchoolAssistantDrawer />
        <AccessibilityDrawer />
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#172233]">
      <Header />
      <main className="flex-1">
        {route === 'home' && <HomePage />}
        {route === 'about' && <AboutPage />}
        {route === 'academics' && <AcademicsPage />}
        {route === 'admissions' && <AdmissionsPage />}
        {route === 'facilities' && <FacilitiesPage />}
        {route === 'faculty' && <FacultyPage />}
        {route === 'notices' && <NoticesPage />}
        {route === 'gallery' && <GalleryPage />}
        {route === 'contact' && <ContactPage />}
      </main>
      <Footer />
      <FloatingWhatsApp />
      <GlobalSearchModal />
      <SchoolAssistantDrawer />
      <AccessibilityDrawer />
    </div>
  );
};

export default function App() {
  return (
    <AccessibilityProvider>
      <SchoolProvider>
        <EcosystemProvider>
          <AppShell />
        </EcosystemProvider>
      </SchoolProvider>
    </AccessibilityProvider>
  );
}
