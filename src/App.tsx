import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AdmissionEnquiryModal } from './components/AdmissionEnquiryModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { FacultyPage } from './pages/FacultyPage';
import { GalleryPage } from './pages/GalleryPage';
import { GalleryAlbumPage } from './pages/GalleryAlbumPage';
import { HomePage } from './pages/HomePage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const attemptScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      if (!attemptScroll()) {
        const t = window.setTimeout(attemptScroll, 120);
        return () => window.clearTimeout(t);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
};

export function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="min-h-screen flex flex-col bg-white text-[#263746]">
        <Navbar onOpenEnquiry={() => setEnquiryOpen(true)} />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenEnquiry={() => setEnquiryOpen(true)} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route
              path="/admissions"
              element={<AdmissionsPage onOpenEnquiry={() => setEnquiryOpen(true)} />}
            />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/facilities/:slug" element={<FacilitiesPage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/gallery/:albumId" element={<GalleryAlbumPage />} />
            <Route path="/faculty" element={<FacultyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage onOpenEnquiry={() => setEnquiryOpen(true)} />} />
          </Routes>
        </div>
        <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />
      </div>

      <AdmissionEnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </BrowserRouter>
  );
}

export default App;
