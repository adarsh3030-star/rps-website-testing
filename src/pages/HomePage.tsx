import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { HighlightsSection } from '../components/home/HighlightsSection';
import { AboutSection } from '../components/home/AboutSection';
import { AcademicsSection } from '../components/home/AcademicsSection';
import { FacilitiesSection } from '../components/home/FacilitiesSection';
import { AchievementsSection } from '../components/home/AchievementsSection';
import { StudentLifeSection } from '../components/home/StudentLifeSection';
import { GallerySection } from '../components/home/GallerySection';
import { LeadershipSection } from '../components/home/LeadershipSection';
import { NewsSection } from '../components/home/NewsSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { AdmissionsBanner } from '../components/home/AdmissionsBanner';
import { ContactSection } from '../components/home/ContactSection';

interface HomePageProps {
  onOpenEnquiry: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenEnquiry }) => {
  return (
    <main>
      <HeroSection onOpenEnquiry={onOpenEnquiry} />
      <HighlightsSection />
      <AboutSection />
      <AcademicsSection />
      <FacilitiesSection />
      <AchievementsSection />
      <StudentLifeSection />
      <GallerySection />
      <LeadershipSection />
      <NewsSection />
      <TestimonialsSection />
      <AdmissionsBanner onOpenEnquiry={onOpenEnquiry} />
      <ContactSection />
    </main>
  );
};
