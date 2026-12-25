import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from './SocialIcons';
import { SCHOOL_INFO } from '../data/schoolData';

interface FooterProps {
  onOpenEnquiry: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC<FooterProps> = ({ onOpenEnquiry }) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#102A43] text-white/85 border-t border-[#D6AD60]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & School Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 bg-white/95 rounded-xl px-3.5 py-2">
              <img
                src={SCHOOL_INFO.logoUrl}
                alt="RPS Public School Dharuhera"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/80">
              Spread across 5 acres of serene green land on the Dharuhera-Bhiwadi Expressway,{' '}
              <strong className="text-white">RPS Public School, Dharuhera</strong> carries forward the
              27-year educational legacy of RPS Group of Schools—blending traditional values with
              progressive, technology-enabled CBSE education.
            </p>
            <div className="inline-flex flex-wrap gap-2 text-xs">
              <span className="rounded-md bg-white/10 px-3 py-1.5 border border-white/10 text-white">
                CBSE Affiliation No: <strong className="text-[#D6AD60]">{SCHOOL_INFO.cbseAffiliationCode}</strong>
              </span>
              <span className="rounded-md bg-white/10 px-3 py-1.5 border border-white/10 text-white">
                School Code: <strong className="text-[#D6AD60]">{SCHOOL_INFO.cbseSchoolCode}</strong>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D6AD60] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-white transition">About RPS</Link></li>
              <li><Link to="/facilities" className="hover:text-white transition">Campus Facilities</Link></li>
              <li><Link to="/achievements" className="hover:text-white transition">Board & Exam Results</Link></li>
              <li><Link to="/activities" className="hover:text-white transition">Student Activities</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition">Photo & Video Gallery</Link></li>
              <li><Link to="/faculty" className="hover:text-white transition">Faculty Directory</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact & Directions</Link></li>
            </ul>
          </div>

          {/* Admission Resources */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D6AD60] mb-4">
              Admissions & Academics
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="hover:text-white transition text-left cursor-pointer"
                >
                  Admission Enquiry Form
                </button>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.portals.onlineAdmission}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition"
                >
                  <span>Online Admission Portal</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D6AD60]" />
                </a>
              </li>
              <li><Link to="/admissions#instructions" className="hover:text-white transition">Admission Instructions</Link></li>
              <li><Link to="/admissions#fees" className="hover:text-white transition">Fee Structure (2027–28)</Link></li>
              <li><Link to="/admissions#prospectus" className="hover:text-white transition">Download Prospectus</Link></li>
              <li><Link to="/academics#planners" className="hover:text-white transition">Academic Planners (2026–27)</Link></li>
              <li><Link to="/about#disclosure" className="hover:text-white transition">CBSE Mandatory Disclosure</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D6AD60]">
              Campus Contact
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={SCHOOL_INFO.portals.googleMapsPlace}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-white transition"
              >
                <MapPin className="h-4 w-4 text-[#D6AD60] shrink-0 mt-1" />
                <span>{SCHOOL_INFO.address}</span>
              </a>
              <a
                href={`tel:${SCHOOL_INFO.phone}`}
                className="flex items-center gap-2.5 hover:text-white transition"
              >
                <Phone className="h-4 w-4 text-[#D6AD60] shrink-0" />
                <span>{SCHOOL_INFO.phone} / {SCHOOL_INFO.admissionPhone}</span>
              </a>
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-white transition"
              >
                <Mail className="h-4 w-4 text-[#D6AD60] shrink-0" />
                <span>{SCHOOL_INFO.email}</span>
              </a>
            </div>

            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider text-white/60 mb-2.5">Connect With Us</p>
              <div className="flex items-center gap-2.5">
                {[
                  { icon: FacebookIcon, href: SCHOOL_INFO.social.facebook, label: 'Facebook' },
                  { icon: InstagramIcon, href: SCHOOL_INFO.social.instagram, label: 'Instagram' },
                  { icon: YoutubeIcon, href: SCHOOL_INFO.social.youtube, label: 'YouTube' },
                  { icon: TwitterIcon, href: SCHOOL_INFO.social.twitter, label: 'Twitter' },
                  { icon: LinkedinIcon, href: SCHOOL_INFO.social.linkedin, label: 'LinkedIn' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="h-9 w-9 rounded-lg bg-white/10 hover:bg-[#D6AD60] hover:text-[#102A43] flex items-center justify-center transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#0B1E30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p className="text-center sm:text-left">
            &copy; {CURRENT_YEAR} RPS Public School, Dharuhera. All Rights Reserved. &middot; CBSE Affiliated Senior Secondary School
          </p>
          <div className="flex items-center gap-4">
            <a
              href={SCHOOL_INFO.portals.cbsePortal}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              CBSE Portal
            </a>
            <a
              href={SCHOOL_INFO.portals.campusProApp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              CampusPro App
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 text-white hover:bg-[#D6AD60] hover:text-[#102A43] transition cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
