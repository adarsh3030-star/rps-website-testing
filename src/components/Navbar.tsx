import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ExternalLink,
  FileCheck2,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface NavSubItem {
  label: string;
  to: string;
  external?: boolean;
}

interface NavItem {
  label: string;
  to: string;
  children?: NavSubItem[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'About School', to: '/about#overview' },
      { label: 'Our Vision & Philosophy', to: '/about#vision' },
      { label: 'The Visionary (Founder)', to: '/about#founder' },
      { label: "Chairperson's Message", to: '/about#chairperson' },
      { label: "CEO's Message", to: '/about#ceo' },
      { label: "Deputy CEO's Message", to: '/about#deputy-ceo' },
      { label: "Principal's Message", to: '/about#principal' },
      { label: 'CBSE Mandatory Disclosure', to: '/about#disclosure' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics',
    children: [
      { label: 'Academic Wings & Curriculum', to: '/academics#wings' },
      { label: 'Academic Planners (2026–27)', to: '/academics#planners' },
      { label: 'Holistic Planners', to: '/academics#holistic' },
      { label: 'Corporate Collaborations', to: '/academics#collaborations' },
      { label: 'RPS Prodigies (Alumni)', to: '/academics#prodigies' },
    ],
  },
  {
    label: 'Admissions',
    to: '/admissions',
    children: [
      { label: 'Admission Instructions', to: '/admissions#instructions' },
      { label: 'Fee Structure (2027–28)', to: '/admissions#fees' },
      { label: 'Prospectus & Almanac', to: '/admissions#prospectus' },
      { label: 'Scholarship Test (SCAT)', to: '/admissions#scat' },
      {
        label: 'Online Admission Portal',
        to: SCHOOL_INFO.portals.onlineAdmission,
        external: true,
      },
    ],
  },
  {
    label: 'Facilities',
    to: '/facilities',
    children: [
      { label: 'All Campus Facilities', to: '/facilities' },
      { label: 'Smart Classrooms & Library', to: '/facilities/Smart-Class-Room' },
      { label: 'Science & Computer Labs', to: '/facilities/Physics-Lab' },
      { label: 'Auditorium (300+ Seating)', to: '/facilities/Activity-Room' },
      { label: 'Sports, Cricket, Badminton & Archery', to: '/facilities/Sports-Games' },
      { label: 'Music, Dance, Art & Band', to: '/facilities/Art-Of-Music' },
      { label: 'Transport, Yoga & Medical Care', to: '/facilities/Transport-Facility' },
    ],
  },
  {
    label: 'Activities',
    to: '/activities',
    children: [
      { label: 'Student Life & Wing Activities', to: '/activities#wings' },
      { label: 'Educational Excursions & Tours', to: '/activities#excursions' },
      { label: 'Monthly Newsletters (2026)', to: '/activities#newsletters' },
      { label: 'Latest News & Academic Calendar', to: '/activities#news' },
    ],
  },
  {
    label: 'Achievements',
    to: '/achievements',
    children: [
      { label: 'CBSE XII & X Board Results', to: '/achievements#cbse' },
      { label: 'IIT JEE & NEET Selections', to: '/achievements#jee-neet' },
      { label: 'NDA, CUET & CLAT Qualifiers', to: '/achievements#nda-cuet-clat' },
      { label: 'Olympiads (RPS / SOF / Silverzone)', to: '/achievements#olympiads' },
      { label: 'Sports, Cultural & Science Quizzes', to: '/achievements#sports-cultural' },
    ],
  },
  {
    label: 'Gallery',
    to: '/gallery',
    children: [
      { label: 'Photo Albums & Masonry Gallery', to: '/gallery#photos' },
      { label: 'Video Gallery', to: '/gallery#videos' },
    ],
  },
  {
    label: 'Faculty',
    to: '/faculty',
    children: [
      { label: 'Academic Heads', to: '/faculty#heads' },
      { label: 'Subject Experts (Foundation)', to: '/faculty#experts' },
      { label: 'Post Graduate & Trained Faculty', to: '/faculty#teaching' },
      { label: 'Managing Committee', to: '/faculty#committee' },
    ],
  },
  { label: 'Contact Us', to: '/contact' },
];

interface NavbarProps {
  onOpenEnquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry }) => {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const routeKey = `${location.pathname}${location.hash}`;
  const [closedRouteKey, setClosedRouteKey] = useState(routeKey);
  const isMobileOpen = mobileOpen && closedRouteKey === routeKey;

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const handleMouseEnter = (label: string) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Institutional Utility Bar */}
      <div className="bg-[#102A43] text-white/90 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="hidden md:inline-flex items-center gap-1.5 truncate">
              <MapPin className="h-3.5 w-3.5 text-[#D6AD60] shrink-0" />
              <span className="truncate">{SCHOOL_INFO.shortAddress}</span>
            </span>
            <a
              href={`tel:${SCHOOL_INFO.phone}`}
              className="inline-flex items-center gap-1.5 hover:text-[#D6AD60] transition shrink-0"
            >
              <Phone className="h-3.5 w-3.5 text-[#D6AD60]" />
              <span>{SCHOOL_INFO.phone}</span>
            </a>
            <span className="hidden lg:inline-block text-white/40">|</span>
            <span className="hidden lg:inline-block text-white/80">
              CBSE Affiliation: <strong className="text-white font-semibold">{SCHOOL_INFO.cbseAffiliationCode}</strong> &middot; School Code: <strong className="text-white font-semibold">{SCHOOL_INFO.cbseSchoolCode}</strong>
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/about#disclosure"
              className="hidden sm:inline-flex items-center gap-1 hover:text-[#D6AD60] transition"
            >
              <FileCheck2 className="h-3.5 w-3.5 text-[#D6AD60]" />
              <span>Mandatory Disclosure</span>
            </Link>
            <span className="hidden sm:inline-block text-white/30">|</span>
            <a
              href={SCHOOL_INFO.portals.campusProApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#D6AD60] hover:text-white transition"
            >
              <span>CampusPro Portal</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Main navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80'
            : 'bg-white border-b border-slate-200/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src={SCHOOL_INFO.logoUrl}
              alt="RPS Public School Dharuhera Logo"
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="hidden sm:block xl:hidden 2xl:block leading-tight">
              <p className="font-display text-base font-bold text-[#102A43] tracking-tight">
                RPS Public School
              </p>
              <p className="text-[11px] font-medium uppercase tracking-widest text-[#1769AA]">
                Dharuhera &middot; Est. RPSGOI
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden xl:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const active = isActive(item.to);
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && handleMouseEnter(item.label)}
                  onMouseLeave={() => hasChildren && handleMouseLeave()}
                >
                  <Link
                    to={item.to}
                    className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'text-[#1769AA] bg-[#F4F7FA]'
                        : 'text-[#263746] hover:text-[#102A43] hover:bg-[#F4F7FA]/70'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                          openDropdown === item.label ? 'rotate-180 text-[#1769AA]' : ''
                        }`}
                      />
                    )}
                  </Link>

                  {hasChildren && openDropdown === item.label && (
                    <div
                      className="absolute left-0 top-full pt-2 w-64 z-50"
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="rounded-xl bg-white shadow-xl ring-1 ring-slate-200/80 py-2 overflow-hidden">
                        {item.children!.map((sub) =>
                          sub.external ? (
                            <a
                              key={sub.label}
                              href={sub.to}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between px-4 py-2.5 text-[13px] font-medium text-[#263746] hover:bg-[#F4F7FA] hover:text-[#1769AA] transition-colors"
                            >
                              <span>{sub.label}</span>
                              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                            </a>
                          ) : (
                            <Link
                              key={sub.label}
                              to={sub.to}
                              onClick={() => setOpenDropdown(null)}
                              className="block px-4 py-2.5 text-[13px] font-medium text-[#263746] hover:bg-[#F4F7FA] hover:text-[#1769AA] transition-colors"
                            >
                              {sub.label}
                            </Link>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#102A43] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm hover:bg-[#1769AA] transition-all duration-200 cursor-pointer border border-[#D6AD60]/40"
            >
              Admission Enquiry
            </button>

            <button
              type="button"
              onClick={() => {
                setClosedRouteKey(routeKey);
                setMobileOpen((v) => (closedRouteKey !== routeKey ? true : !v));
              }}
              className="xl:hidden inline-flex items-center justify-center rounded-lg p-2.5 text-[#102A43] hover:bg-[#F4F7FA] transition cursor-pointer"
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        className={`xl:hidden fixed inset-x-0 top-[116px] bottom-0 z-40 bg-white overflow-y-auto transition-all duration-300 ${
          isMobileOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <div className="px-4 py-5 space-y-1.5 pb-24">
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const expanded = mobileExpanded === item.label;
            return (
              <div key={item.label} className="border-b border-slate-100 pb-1.5">
                <div className="flex items-center justify-between">
                  <Link
                    to={item.to}
                    className={`flex-1 py-2.5 px-3 rounded-lg text-base font-medium ${
                      isActive(item.to) ? 'text-[#1769AA] bg-[#F4F7FA]' : 'text-[#102A43]'
                    }`}
                  >
                    {item.label}
                  </Link>
                  {hasChildren && (
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      className="p-2.5 text-slate-500 hover:text-[#102A43] cursor-pointer"
                      aria-label={`Toggle ${item.label} submenu`}
                    >
                      <ChevronDown
                        className={`h-5 w-5 transition-transform duration-200 ${
                          expanded ? 'rotate-180 text-[#1769AA]' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {hasChildren && expanded && (
                  <div className="pl-5 pr-2 py-1.5 space-y-1">
                    {item.children!.map((sub) =>
                      sub.external ? (
                        <a
                          key={sub.label}
                          href={sub.to}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between py-2 px-3 rounded-md text-sm text-[#263746] hover:bg-[#F4F7FA]"
                        >
                          <span>{sub.label}</span>
                          <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                        </a>
                      ) : (
                        <Link
                          key={sub.label}
                          to={sub.to}
                          className="block py-2 px-3 rounded-md text-sm text-[#263746] hover:bg-[#F4F7FA]"
                        >
                          {sub.label}
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-4 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="w-full rounded-lg bg-[#102A43] px-5 py-3.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-[#1769AA] transition cursor-pointer"
            >
              Admission Enquiry
            </button>
            <a
              href={SCHOOL_INFO.portals.onlineAdmission}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-lg border border-[#1769AA] px-5 py-3 text-sm font-semibold text-[#1769AA]"
            >
              <span>Official Online Admission Portal</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
