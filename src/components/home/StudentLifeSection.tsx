import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { activitiesExtraData, mediaData } from '../../data/schoolData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SmartImage } from '../SmartImage';

const ACTIVITY_CARDS = [
  {
    title: 'Cultural Celebrations & Annual Day',
    category: 'Cultural Activities',
    description:
      'Grand productions including Annual Day UDBHAV, Navrupa, and Bharat Ek Khoj fostering artistic confidence and heritage.',
    image:
      mediaData.albums.find((a) => a.title.includes('UDBHAV'))?.coverUrl ||
      mediaData.albums[1]?.coverUrl,
    to: '/activities#wings',
  },
  {
    title: 'Educational Excursions & Nature Tours',
    category: 'Educational Excursions',
    description:
      'Guided experiential expeditions including Jim Corbett National Park and heritage learning tours beyond classroom walls.',
    image: activitiesExtraData.jimCorbett[0] || activitiesExtraData.educationalTour[0],
    to: '/activities#excursions',
  },
  {
    title: 'Debates, Drama & Youth Parliament',
    category: 'Competitions',
    description:
      'Youth Parliament, William Shakespeare Drama, English Elocution, and inter-house literary competitions.',
    image:
      mediaData.albums.find((a) => a.title.includes('Youth Parliament'))?.coverUrl ||
      mediaData.albums.find((a) => a.title.includes('Shakespear'))?.coverUrl ||
      mediaData.albums[4]?.coverUrl,
    to: '/activities#wings',
  },
  {
    title: 'Primary & Middle Sports Meets',
    category: 'Sports Events',
    description:
      'Annual Sports Meets, Inter-Class Skating Rolling Rhythm, Badminton tournaments, Cricket, and SGFI qualifiers.',
    image: mediaData.albums[0]?.coverUrl,
    to: '/facilities/Sports-Games',
  },
  {
    title: 'Science Quizzes & Regional Exhibitions',
    category: 'Science Activities',
    description:
      'Inter-House Science Quizzes, Haryana Science Quiz, and CBSE Regional Science Exhibition innovations.',
    image:
      mediaData.albums.find((a) => a.title.includes('SCIENCE QUIZ'))?.coverUrl ||
      mediaData.albums[6]?.coverUrl,
    to: '/achievements#sports-cultural',
  },
  {
    title: 'Olympiads & Math Marathons',
    category: 'Olympiads',
    description:
      'Structured drill tests and felicitation ceremonies for All India RPS Olympiad, IOQM, SOF, and Silverzone.',
    image:
      mediaData.albums.find((a) => a.title.includes('Olympiad Felicitation'))?.coverUrl ||
      mediaData.albums[10]?.coverUrl,
    to: '/achievements#olympiads',
  },
  {
    title: 'Workshops & Industry Internships',
    category: 'Workshops',
    description:
      'Skill workshops, Mangalarogya wellness sessions, and Founder Internships Programme with Orahi powered by Google.',
    image:
      mediaData.albums.find((a) => a.title.includes('Orahi'))?.coverUrl ||
      mediaData.albums[16]?.coverUrl,
    to: '/activities#wings',
  },
  {
    title: 'Monthly Student Newsletters',
    category: 'Student Newsletters',
    description:
      'Edition-by-edition digital chronicles from Primary (Grades IV–V) and Middle Wing capturing student milestones.',
    image:
      mediaData.albums.find((a) => a.title.includes('Satra Aarambh'))?.coverUrl ||
      mediaData.albums[8]?.coverUrl,
    to: '/activities#newsletters',
  },
];

export const StudentLifeSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#F4F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                Student Life &amp; Co-Curriculars
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
                Vibrant Campus Life Beyond Textbooks
              </h2>
            </div>
            <Link
              to="/activities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1769AA] hover:text-[#102A43] transition shrink-0"
            >
              <span>Explore Activities &amp; Newsletters</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACTIVITY_CARDS.map((card, idx) => (
            <RevealOnScroll key={card.title} delayMs={(idx % 4) * 70}>
              <Link
                to={card.to}
                className="group block h-full rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-44 overflow-hidden bg-slate-200">
                  <SmartImage
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-md bg-[#D6AD60] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#102A43]">
                    {card.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-[#102A43] group-hover:text-[#1769AA] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#263746]/80 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
