import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from '../SocialIcons';
import { SCHOOL_INFO } from '../../data/schoolData';
import { RevealOnScroll } from '../RevealOnScroll';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const mailtoHref = `mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(
    `[Website Contact] ${subject} - ${name}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`
  )}`;

  return (
    <section id="contact-section" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              Get In Touch
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
              Visit or Contact RPS Public School, Dharuhera
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details + Map */}
          <div className="lg:col-span-6 space-y-6">
            <RevealOnScroll>
              <div className="rounded-2xl bg-[#F4F7FA] border border-slate-200/80 p-6 sm:p-8 space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#102A43]">
                    {SCHOOL_INFO.name}
                  </h3>
                  <p className="text-xs text-[#1769AA] font-semibold mt-0.5">
                    CBSE Affiliation No: {SCHOOL_INFO.cbseAffiliationCode} &middot; School Code:{' '}
                    {SCHOOL_INFO.cbseSchoolCode}
                  </p>
                </div>

                <div className="space-y-3.5 text-sm text-[#263746]">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#1769AA] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#102A43]">Campus Address</p>
                      <p>{SCHOOL_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#1769AA] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#102A43]">Phone &amp; Admission Desk</p>
                      <p>
                        School Mobile:{' '}
                        <a
                          href={`tel:${SCHOOL_INFO.phone}`}
                          className="text-[#1769AA] font-medium hover:underline"
                        >
                          {SCHOOL_INFO.phone}
                        </a>
                      </p>
                      <p>
                        Admission Query:{' '}
                        <a
                          href={`tel:${SCHOOL_INFO.admissionPhone}`}
                          className="text-[#1769AA] font-medium hover:underline"
                        >
                          {SCHOOL_INFO.admissionPhone}
                        </a>{' '}
                        &middot; Landline: {SCHOOL_INFO.telephone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#1769AA] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#102A43]">Official Email</p>
                      <a
                        href={`mailto:${SCHOOL_INFO.email}`}
                        className="text-[#1769AA] font-medium hover:underline"
                      >
                        {SCHOOL_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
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
                        className="h-9 w-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#102A43] hover:bg-[#102A43] hover:text-white transition"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>

                  <a
                    href={SCHOOL_INFO.portals.googleMapsPlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1769AA] hover:text-[#102A43]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </RevealOnScroll>

            {/* Interactive Map */}
            <RevealOnScroll delayMs={100}>
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm h-64 bg-slate-100">
                <iframe
                  title="RPS Public School Dharuhera Location Map"
                  src={SCHOOL_INFO.portals.googleMapsEmbed}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </RevealOnScroll>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-6">
            <RevealOnScroll delayMs={120}>
              <div className="rounded-2xl bg-white border border-slate-200/90 shadow-lg p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold text-[#102A43]">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm text-[#263746]/80">
                  Have a question about admissions, transport routes, or academics? Write to our
                  office directly.
                </p>

                {sent ? (
                  <div className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-5 space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#102A43]">Message Ready to Send</p>
                        <p className="text-sm text-[#263746] mt-1">
                          Thank you, <strong>{name}</strong>. Since this redesigned frontend runs
                          statically without a server database, click below to dispatch your
                          message directly via email to <strong>{SCHOOL_INFO.email}</strong>.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#102A43] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1769AA] transition"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Dispatch via Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSent(false)}
                        className="text-xs font-semibold text-[#1769AA] underline cursor-pointer"
                      >
                        Compose Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#102A43] mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#102A43] mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#102A43] mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#102A43] mb-1">
                          Subject
                        </label>
                        <select
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
                        >
                          <option>General Enquiry</option>
                          <option>Admissions &amp; Fee Structure</option>
                          <option>Transport &amp; Bus Routes</option>
                          <option>Transfer Certificate (TC)</option>
                          <option>Parent Feedback</option>
                          <option>Faculty / Careers</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#102A43] mb-1">
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your query here..."
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
                      />
                    </div>

                    <div className="flex items-start gap-2 rounded-lg bg-[#F4F7FA] p-3 text-[11px] text-slate-600">
                      <Info className="h-4 w-4 text-[#1769AA] shrink-0 mt-0.5" />
                      <span>
                        Static frontend preview: submitting generates an email handoff to{' '}
                        <strong>{SCHOOL_INFO.email}</strong> (server-side form endpoint integration
                        needed for direct automated inbox delivery).
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#102A43] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1769AA] transition cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Prepare &amp; Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};
