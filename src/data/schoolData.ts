import facilitiesJson from './generated/facilities.json';
import newsCalendarJson from './generated/newsAndCalendar.json';
import mediaJson from './generated/media.json';
import galleryAlbumsJson from './generated/galleryAlbums.json';
import documentsJson from './generated/documents.json';
import achievementsJson from './generated/achievements.json';
import facultyJson from './generated/faculty.json';
import facultyStructuredJson from './generated/facultyStructured.json';
import activitiesExtraJson from './generated/activitiesExtra.json';

export const SCHOOL_INFO = {
  name: 'RPS Public School, Dharuhera',
  fullName: 'Rao Pahlad Singh (RPS) Public School, Dharuhera',
  tagline: 'Inspiring Minds. Shaping Futures.',
  motto: 'Education is not only knowledge of facts but also of values.',
  address: 'V.P.O. Ghatal, Dharuhera-Bhiwadi Expressway, Opp. Dwarkadhish Society, Dharuhera - 123106, Rewari, Haryana, India',
  shortAddress: 'V.P.O. Ghatal, Dharuhera-Bhiwadi Expressway, Haryana',
  phone: '+91-9467064534',
  admissionPhone: '+91-9467064577',
  telephone: '01274-297456 / 57 / 58',
  email: 'rpsdharuhera@gmail.com',
  website: 'https://www.rpsdharuhera.edu.in/',
  cbseAffiliationCode: '531312',
  cbseSchoolCode: '41300',
  logoUrl: 'https://www.rpsdharuhera.edu.in/Images/Dharuhera%20lOGO.png',
  faviconUrl: 'https://www.rpsdharuhera.edu.in/Images/favicon.png?v=0.1',
  heroCampusImages: [
    'https://webcp.enablesoft.in/WebsiteImages/56_1/FlashPhoto/638702127795467624.jpeg',
    'https://www.rpsdharuhera.edu.in/images/welcome-img.jpg',
    'https://www.rpsdharuhera.edu.in/images/flash-img.jpg',
  ],
  campusTourVideoEmbed: 'https://www.youtube.com/embed/U_sf2-RS7fI',
  portals: {
    onlineAdmission: 'https://dhr.rpscampus.in/studentenq.aspx?SchoolId=12',
    campusProApp: 'https://app.rpscampus.in/',
    cbsePortal: 'https://www.cbse.gov.in/',
    rpsFranchise: 'https://rpsfranchise.com/',
    googleMapsPlace:
      'https://www.google.com/maps/place/RPS+Dharuhera/%4028.232705,76.826985,11z/data=!4m5!3m4!1s0x0:0x3240ccf2051d8ff0!8m2!3d28.2327055!4d76.8269848?hl=en',
    googleMapsEmbed:
      'https://maps.google.com/maps?q=RPS%20Public%20School%20Dharuhera%20Ghatal%20Haryana&t=&z=14&ie=UTF8&iwloc=&output=embed',
    feeStructureImg: 'https://webcp.enablesoft.in/WebsiteDocs/56_1/Download/639264804305149531.jpg',
    prospectusPdfs: [
      {
        label: 'Official School Prospectus (Latest Edition)',
        url: 'https://webcp.enablesoft.in/WebsiteDocs/56_1/Download/639100469399053330.pdf',
      },
      {
        label: 'RPS Group Information Brochure',
        url: 'https://webcp.enablesoft.in/WebsiteDocs/56_1/Download/637425039137315041.pdf',
      },
    ],
    almanacFlipbooks: [
      { label: 'RPS Almanac — Digital Flipbook I', url: 'https://heyzine.com/flip-book/4f46e2631d.html' },
      { label: 'RPS Almanac — Digital Flipbook II', url: 'https://heyzine.com/flip-book/129f6acd2e.html' },
    ],
  },
  social: {
    facebook: 'https://www.facebook.com/rpsdharuhera/',
    instagram: 'https://www.instagram.com/dharuherarps/',
    youtube: 'https://www.youtube.com/@RPSPublicSchoolDharuhera',
    twitter: 'https://twitter.com/DharuheraRps',
    linkedin: 'https://www.linkedin.com/in/rps-dharuhera-rewari-739a44291',
  },
} as const;

export interface HighlightStat {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
}

export const VERIFIED_HIGHLIGHTS: HighlightStat[] = [
  {
    id: 'campus',
    value: 5,
    suffix: ' Acres',
    label: 'Green Campus',
    detail: 'Open, eco-friendly learning campus in the lap of nature',
  },
  {
    id: 'legacy',
    value: 27,
    suffix: ' Years',
    label: 'RPS Legacy',
    detail: 'Pioneering value-based education in Haryana since 1998',
  },
  {
    id: 'faculty',
    value: 83,
    suffix: '+',
    label: 'Qualified Educators',
    detail: 'Dedicated full-time scholars and subject mentors',
  },
  {
    id: 'buses',
    value: 100,
    suffix: '+',
    label: 'Transport Fleet',
    detail: 'Low-floor buses serving a 35 km radius safely',
  },
  {
    id: 'cbse-top',
    value: 99.8,
    suffix: '%',
    decimals: 1,
    label: 'CBSE XII Topper 2026',
    detail: 'Highest Class XII board score achieved by Swati Singh',
  },
];

export const ABOUT_CONTENT = {
  headline: 'Education Is Not Only Knowledge of Facts, But Also of Values',
  paragraphs: [
    'Rao Pahlad Singh (RPS) Public School, Dharuhera, is spread across 5 acres of open land, nestled in the lap of nature. The school was founded with the vision of spreading value-based education to every corner of India.',
    'With a distinguished legacy of 27 years of landmark contributions in the field of education, RPS Group of Schools has emerged as a significant link in the chain of institutions established by (Late) Dr. O.P. Yadav, a renowned advocate and educationist passionately committed to the cause of quality education.',
    'This vision continues to take shape under the dynamic leadership of its Chairperson, Dr. (Mrs.) Pavitra Rao, and its CEO, Er. Manish Rao. Over the years, RPS has consistently secured a coveted position among the top schools of Haryana, reflecting its excellence across diverse disciplines.',
    'At RPS Schools, we believe in the uniqueness of every child and strive to create a child-friendly, conducive environment that makes learning a joyful and lifelong experience.',
  ],
  vision:
    'At RPS, we dream of nurturing upright global citizens who are ready to become the torchbearers of the nation. Our vision is to empower students to acquire, demonstrate, and articulate knowledge and skills with confidence. We are committed to achieving excellence through a curriculum that blends the richness of traditional values with the innovation of progressive education, preparing students for a dynamic and ever-evolving world. Through collaboration between educators, parents, and the community, we aim to create a supportive environment where curiosity, critical thinking, and character development flourish, guiding our students to succeed and make meaningful contributions to the world.',
  images: {
    campusPrimary: 'https://www.rpsdharuhera.edu.in/images/welcome-img.jpg',
    campusSecondary: 'https://webcp.enablesoft.in/WebsiteImages/56_1/FlashPhoto/638558650100047633.jpg',
  },
};

export interface LeaderProfile {
  id: string;
  role: string;
  name: string;
  image: string;
  excerpt: string;
  paragraphs: string[];
}

export const LEADERSHIP: LeaderProfile[] = [
  {
    id: 'chairperson',
    role: 'Chairperson, RPSGOI',
    name: 'Dr. (Mrs.) Pavitra Rao',
    image: 'https://webcp.enablesoft.in/Adm_panel/ImpMessage/1/56/CHAIRPERSON/CHAIRPERSON.png',
    excerpt:
      'Education has always been regarded as the strongest foundation upon which the future is built. Schools must be sanctuaries of inspiration—spaces that ignite curiosity and nurture creativity.',
    paragraphs: [
      '"Education is not the learning of facts, but the awakening of wisdom that empowers every child to rise beyond limitations."',
      'Education has always been regarded as the strongest foundation upon which the future is built. Schools, therefore, must be sanctuaries of inspiration—spaces that ignite curiosity, nurture creativity, and promise safety and warmth.',
      "At RPS, we remain steadfast in our commitment to providing an enriching and empowering beginning to every learner's journey. Our purpose extends beyond academics; it is to serve society with integrity, shaping young individuals who are prepared to lead with compassion, courage, and clarity.",
      "I am confident you will appreciate our passion for nurturing young minds—supporting their aspirations, refining their abilities, and encouraging them to move forward with confidence. What will stand out, I hope, is our belief in each child's innate potential and our commitment to bringing out the very best in them.",
      'We strive to create a holistic learning environment that celebrates individuality, fosters meaningful engagement, and strengthens the bond between school and community. Our aim is simple yet profound: to shape progressive, responsible, and forward-thinking citizens who also value their culture and roots.',
    ],
  },
  {
    id: 'ceo',
    role: 'Chief Executive Officer',
    name: 'Er. Manish Rao',
    image: 'https://webcp.enablesoft.in/Adm_panel/ImpMessage/1/56/CEO/CEO.png',
    excerpt:
      'RPS is a high-tech, futuristic school where knowledge reigns supreme. We aim at grooming each child academically, socially, and spiritually into a confident global citizen.',
    paragraphs: [
      'RPS is a high-tech, futuristic, numero uno school where knowledge reigns supreme. We aim at grooming each child academically, socially, and spiritually so that he/she becomes a very confident and well-balanced citizen of the world. We can also very proudly say that we are the pioneers in digital learning and we always upgrade technology so that we are able to provide a cutting-edge technology platform for our students.',
      "RPS has always believed that education can bring about a positive change in society. This has led us to come up with initiatives like Hope for the Future, Women Empowerment for Educational Development, and Rural Education Mission. Through these initiatives, we hope to leave an indelible mark on society.",
      "We instill the values of creative thinking, confidence building and respecting other's values and beliefs, and developing a spirit of tolerance. The scholars are skillfully trained in Life Skill Education too. The purpose of education must extend beyond purely clinical outputs. It must contain ethical underpinning and promote values that we aspire to as a community. We must remember that intelligence with character is the ultimate goal of true education.",
    ],
  },
  {
    id: 'deputy-ceo',
    role: 'Deputy CEO',
    name: 'Mr. Kunal Rao',
    image: 'https://www.rpsdharuhera.edu.in/Images/deptyceo.jpg',
    excerpt:
      'As an alumnus of RPS, I am personally committed to ensuring our schools feel like a second home for our students—a place where they are nurtured, supported, and celebrated.',
    paragraphs: [
      'It is a pleasure and privilege to add my contributions to the prestigious RPS Group of Institutions as the Deputy CEO. I sincerely extend my gratitude to our parent fraternity and all our stakeholders for their trust in RPS over the decades. Their faith drives us to continually strive for excellence.',
      'As an alumnus of RPS, I am personally committed to ensuring our schools feel like a second home for our students—a place where they are nurtured, supported, and celebrated. Together with our dedicated team, we are focused on fostering their academic, emotional, and social growth.',
      'At RPS, doors are always open for our parent partners. Their insights and feedback are invaluable to shape a rewarding journey for our children. We deeply appreciate open and honest communication. Thank you once again for your trust and support.',
    ],
  },
  {
    id: 'principal',
    role: 'Principal',
    name: 'Ms. Ramanpreet Kaur',
    image: 'https://webcp.enablesoft.in/WebsiteImages/56_1/EditorFiles/images/Rps%20principal.png',
    excerpt:
      'Emphasis is laid on personality development, character-building, moral values and imparting of life-skills so that RPS develops well-rounded personalities fine-tuned for modern life.',
    paragraphs: [
      'Every passing year adds to our growth and development. Moving from neo-natal to the toddlers and onto the childhood stage our growth has been phenomenal and surely, not without toil.',
      'Much research and training in the early years have gone into the making of RPS. For teaching-learning process has not made us oblivious of the soft skills. Emphasis is laid on personality development, character-building, moral values and imparting of life-skills. This has kept at bay the related problems of interpersonal relationship, degrading moral values, high level of stress, unhealthy competition and instant gratification of desires, low ethical surrender, reckless living and belief in justifying all means to attain a noble end.',
      'It is no doubt that what RPS develops are well rounded personalities, fine tuned to meet the demands of modern life. May Lord always guide and bless us in our noble endeavor.',
    ],
  },
];

export const FOUNDER_TRIBUTE: LeaderProfile = {
  id: 'founder',
  role: 'Founder Director (The Visionary)',
  name: '(Late) Adv. Dr. O.P. Yadav',
  image: 'https://webcp.enablesoft.in/Adm_panel/ImpMessage/1/56/DIRECTOR/DIRECTOR.png',
  excerpt:
    'Taking inspiration from his father Rao Pahlad Singh, he founded RPS Education Society in 1998 and dedicated his life to igniting the flame of education across Haryana.',
  paragraphs: [
    "Late Dr. O.P. Yadav, Founder Director, RPS Group of Institutions, was a 'Changemaker' in the truest sense of the word. Fondly called 'Bauji', the great visionary is credited with being among the pioneers in Haryana who lit the flame of education in the state bright and made the masses aware that the only way towards progress is through the realms of education. Taking inspiration from the dynamic persona of his father, Rao Pahlad Singh, he founded RPS Education Society in 1998 and steered Mahendargarh in the direction of becoming an Education Hub that found recognition across the country.",
    'Born in village Kanina in Haryana on January 21, 1943, he was a child blessed with the spark to make impossible things possible. Actuated by his passion of serving his motherland, he initiated his career with Indian Air Force in 1962 and dedicated 15 prime years of youth to the forces. This braveheart fought for the nation in 1965 and 1971 Indo-Pak wars too.',
    "A true 'Karmyogi' as Dr. Yadav was, relinquishing Air Force never meant enjoying a slow-paced, post-retirement life. His fiery oratory found its rightful place in the Judicial System where he served Mahendergarh District for 32 years. Bauji was an epitome of courage and conviction. His life was an inspiring saga of commitment to education to which he devoted himself entirely and left an incredible legacy for generations to come.",
  ],
};

export interface AcademicWing {
  id: string;
  title: string;
  grades: string;
  head: string;
  description: string;
  highlights: string[];
  image: string;
}

export const ACADEMIC_WINGS: AcademicWing[] = [
  {
    id: 'primary',
    title: 'Primary Wing',
    grades: 'Pre-Nursery to Grade V',
    head: 'Ms. Anupama Sharma',
    description:
      'Foundational literacy, numeracy, English Language Enrichment (ELE), joyful experiential learning, and character formation in a nurturing child-friendly environment.',
    highlights: ['Interactive Smart Classrooms', 'Zero-Period Co-Curricular Activities', 'Holistic Planner & Olympiad Prep'],
    image: 'https://webcp.enablesoft.in/WebsiteImages/56_1/Gallery/639109034429824256.jpg',
  },
  {
    id: 'middle',
    title: 'Middle Wing',
    grades: 'Grades VI to VIII',
    head: 'Ms. Varsha Kundu',
    description:
      'Deepening conceptual mastery across Mathematics, Sciences, Social Studies, Languages, and Artificial Intelligence alongside Olympiad and Scholars batches.',
    highlights: ['Scholars & Olympiad Batches', 'Science Exhibitions & Quizzes', 'Youth Parliament & Literary Clubs'],
    image: 'https://webcp.enablesoft.in/WebsiteImages/56_1/Gallery/639284444391527121.jpg',
  },
  {
    id: 'secondary',
    title: 'Secondary & Foundation Wing',
    grades: 'Grades IX & X (CBSE)',
    head: 'Mr. Sandeep Yadav',
    description:
      'Structured CBSE board preparation paired with dedicated Academic & Foundation tracks for NTSE, IOQM, Science Olympiads, and early competitive readiness.',
    highlights: ['Academic & Foundation Streams', 'Well-Equipped Science & AI Labs', 'Consistent 99%+ CBSE Board Toppers'],
    image: 'https://webcp.enablesoft.in/WebsiteImages/56_1/FlashPhoto/639134940674187106.jpeg',
  },
  {
    id: 'senior-secondary',
    title: 'Senior Secondary & Competitive Coaching',
    grades: 'Grades XI & XII (CBSE)',
    head: 'Mr. Pankaj Kumar',
    description:
      'Specialized streams in Science (Medical & Non-Medical), Commerce, and Humanities guided by subject experts preparing students for CBSE Boards, IIT JEE, NEET, NDA, CUET & CLAT.',
    highlights: ['IIT JEE & NEET Integrated Mentoring', 'CLAT, CUET & NDA Coaching Support', '99.8% CBSE XII & IIT/AIIMS Selections'],
    image: 'https://webcp.enablesoft.in/WebsiteImages/56_1/FlashPhoto/639076396151056237.jpg',
  },
];

export const ADMISSION_DOCUMENTS = [
  {
    level: 'Pre-Nursery to Grade I',
    docs: [
      'Attested photocopy of Birth Certificate',
      'Latest Passport Size Photographs (3)',
      'Aadhaar Card Photocopy',
    ],
  },
  {
    level: 'Grades II to IX',
    docs: [
      'Birth Certificate',
      'Original TC / SLC (along with SRN, PEN, APAAR ID)',
      'Report Card of previous class',
      'Latest Passport Size Photographs (3)',
      'Aadhaar Card Photocopy',
    ],
  },
  {
    level: 'Grade X',
    docs: [
      'Original TC / SLC (along with SRN, PEN, APAAR ID)',
      'Report Card of Class IX & CBSE Registration Slip of Class IX',
      'Affidavit (reason to change school)',
      'Old & New Residence Proof / Job Transfer Proof',
      'Latest Passport Size Photographs (3) & Aadhaar Card Photocopy',
    ],
  },
  {
    level: 'Grade XI',
    docs: [
      'Original TC / SLC (along with SRN, PEN, APAAR ID)',
      'Character Certificate & Class X Report Card Photocopy',
      'Migration Certificate (for non-CBSE / other state students)',
      'Latest Passport Size Photographs (3) & Aadhaar Card Photocopy',
    ],
  },
  {
    level: 'Grade XII',
    docs: [
      'Original TC / SLC (along with SRN, PEN, APAAR ID)',
      'Character Certificate & Class X Report Card Photocopy',
      'CBSE Registration Slip of Class XI & Affidavit (reason to change school)',
      'Old & New Residence Proof / Job Transfer Proof',
      'Latest Passport Size Photographs (3) & Aadhaar Card Photocopy',
    ],
  },
];

export const CORPORATE_PARTNERS = [
  {
    name: 'Maruti Suzuki India Limited',
    summary:
      'India’s leading automobile manufacturer has entrusted RPS Group of Schools with an educational tie-up for the schooling of its employees’ wards.',
  },
  {
    name: 'Honda Cars India Limited',
    summary:
      'Partnering with RPS Educational Society on shared values of honesty, transparency, and holistic student development across Bhiwadi & Dharuhera.',
  },
  {
    name: 'Jaquar & Co. Pvt. Limited',
    summary:
      'Corporate educational collaboration supporting employee families in the Dharuhera-Bhiwadi industrial corridor.',
  },
];

export const MANAGING_COMMITTEE = [
  { name: 'Adv. Dr. O.P. Yadav', designation: 'Secretary (Founder Director)' },
  { name: 'Smt. Pavitra Rao', designation: 'Chairperson' },
  { name: 'Mrs. Ramanpreet Kaur', designation: 'Principal' },
  { name: 'Smt. Premlata Yadav', designation: 'Women Teacher Member' },
  { name: 'Smt. Suman Yadav', designation: 'Women Teacher Member' },
  { name: 'Sh. Vikram Singh', designation: 'School Teacher Member' },
  { name: 'Sh. Manoj Kumar', designation: 'Member' },
  { name: 'Sh. Devender Singh', designation: 'Member' },
  { name: 'Sh. Narender Singh', designation: 'Member' },
  { name: 'Sh. Dinesh Bedi', designation: 'Member' },
];

export const facilitiesData = facilitiesJson;
export const newsAndCalendarData = newsCalendarJson;
export const mediaData = mediaJson;
export const documentsData = documentsJson;
export const achievementsData = achievementsJson;
export interface FacultyMember {
  id: string;
  name: string;
  subject: string;
  designation: string;
  qualification: string | null;
  wingId: string;
  wingTitle: string;
  image: string;
}

export interface FacultySubjectGroup {
  id: string;
  subject: string;
  teachers: FacultyMember[];
}

export interface FacultyWingData {
  id: string;
  title: string;
  shortLabel: string;
  totalRecords: number;
  groups: FacultySubjectGroup[];
}

export interface FacultyStructuredData {
  academicHeads: FacultyMember[];
  subjectExperts: FacultyWingData;
  wings: FacultyWingData[];
}

export interface GalleryPhoto {
  id: string;
  url: string;
  thumbUrl: string;
  caption: string | null;
}

export interface GalleryAlbum {
  id: string;
  albumId: string;
  title: string;
  category: string;
  verifiedDate: string | null;
  coverUrl: string;
  coverThumb: string;
  photoCount: number;
  photos: GalleryPhoto[];
}

export const galleryAlbumsData = galleryAlbumsJson as GalleryAlbum[];

export const facultyData = facultyJson;
export const facultyStructuredData = facultyStructuredJson as FacultyStructuredData;
export const activitiesExtraData = activitiesExtraJson;
