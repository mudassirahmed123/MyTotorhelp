import {
  BookOpen,
  Star,
  Award,
  Layers,
  Code,
  Calculator,
  TestTube,
  Heart,
  Mic,
  Moon,
  Scroll,
  Globe,
  BookMarked,
  GraduationCap,
  Sparkles,
  Flame,
  Feather,
} from 'lucide-react';

export const coursesData = [
  // ─── Quran Courses (isQuran: true) — 15 total ────────────────────────────

  {
    slug: 'madani-qaida',
    title: 'Madani Qaida',
    description:
      'The perfect starting point for beginners. Learn the Arabic alphabet, pronunciation rules, and foundational reading skills step by step.',
    icon: BookOpen,
    isQuran: true,
    features: [
      'Arabic alphabet & phonics',
      'Proper letter pronunciation',
      'Joining letters & words',
      'Suitable for all ages',
    ],
  },
  {
    slug: 'nazra-quran',
    title: 'Nazra Quran',
    description:
      'Develop fluency in reading the Holy Quran with correct pronunciation. Our expert tutors guide you through each verse with care and patience.',
    icon: Star,
    isQuran: true,
    features: [
      'Fluent Quran reading',
      'Verse-by-verse guidance',
      'One-on-one sessions',
      'Progress tracking',
    ],
  },
  {
    slug: 'tajweed',
    title: 'Tajweed Course',
    description:
      'Master the rules of Tajweed and recite the Quran beautifully. Learn Makharij al-Huroof, Sifat, and advanced recitation rules.',
    icon: Award,
    isQuran: true,
    features: [
      'Rules of Makharij & Sifat',
      'Ghunna & Madd rules',
      'Waqf & Ibtida',
      'Audio feedback sessions',
    ],
  },
  {
    slug: 'hifz-program',
    title: 'Hifz Program',
    description:
      'Memorize the Holy Quran under the guidance of certified Huffaz. Our structured program ensures strong retention for both children and adults.',
    icon: Layers,
    isQuran: true,
    features: [
      'Personalised memorization plan',
      'Daily revision sessions',
      'Certified Hafiz teachers',
      'Parent progress reports',
    ],
  },
  {
    slug: 'quran-translation',
    title: 'Quran Translation',
    description:
      'Understand the meaning of every verse of the Holy Quran. Learn word-by-word translation in Urdu or English to deepen your spiritual connection.',
    icon: Globe,
    isQuran: true,
    features: [
      'Word-by-word translation',
      'Urdu & English available',
      'Context & tafsir notes',
      'Beginner to advanced',
    ],
  },
  {
    slug: 'quran-tafsir',
    title: 'Quran Tafsir',
    description:
      'Dive deep into the meanings, context, and wisdom behind Quranic verses with expert scholars who make Tafsir accessible for everyone.',
    icon: Scroll,
    isQuran: true,
    features: [
      'Classical & modern tafsir',
      'Historical context explained',
      'Thematic Quran study',
      'Scholar-led sessions',
    ],
  },
  {
    slug: 'arabic-language',
    title: 'Arabic Language',
    description:
      'Learn classical Arabic to better understand the Quran and Islamic texts. Our structured curriculum covers grammar, vocabulary, and conversation.',
    icon: Feather,
    isQuran: true,
    features: [
      'Classical Arabic grammar',
      'Quranic vocabulary focus',
      'Reading & writing skills',
      'Interactive exercises',
    ],
  },
  {
    slug: 'islamic-studies',
    title: 'Islamic Studies',
    description:
      'Explore the fundamentals of Islam including Aqeedah, Fiqh, and Seerah. Build a strong Islamic foundation for yourself or your child.',
    icon: Moon,
    isQuran: true,
    features: [
      'Aqeedah & Fiqh basics',
      'Seerah of the Prophet ﷺ',
      'Islamic history & culture',
      'Suitable for all ages',
    ],
  },
  {
    slug: 'basic-duas',
    title: 'Basic Duas & Sunnah',
    description:
      'Learn the essential duas and Sunnah practices for daily life. This course instills love for the Prophet ﷺ through his teachings and supplications.',
    icon: Heart,
    isQuran: true,
    features: [
      'Daily life duas with meaning',
      'Sunnah prayers & practices',
      'Memorization techniques',
      'Kids-friendly approach',
    ],
  },
  {
    slug: 'quran-recitation',
    title: 'Quran Recitation (Tarteel)',
    description:
      'Learn the art of slow, measured and beautiful Quran recitation (Tarteel). Perfect for those who want to recite exactly as the Prophet ﷺ recited.',
    icon: Mic,
    isQuran: true,
    features: [
      'Tarteel & Murattal styles',
      'Breathing & voice control',
      'Famous Qari styles study',
      'Recorded session review',
    ],
  },
  {
    slug: 'ten-qirat',
    title: 'Ten Qira\'at',
    description:
      'Study the ten authentic modes of Quranic recitation (Qira\'at) for advanced students. An enriching journey into the divine oral tradition of the Quran.',
    icon: Sparkles,
    isQuran: true,
    features: [
      'All 10 recitation modes',
      'Advanced students only',
      'Certified instructors',
      'Historical background',
    ],
  },
  {
    slug: 'salah-course',
    title: 'How to Pray (Salah)',
    description:
      'Learn the correct method of performing the five daily prayers with the proper recitations, postures, and conditions according to Sunnah.',
    icon: GraduationCap,
    isQuran: true,
    features: [
      'Step-by-step prayer method',
      'Wudu & purity rules',
      'Prayers for men & women',
      'Video demonstration aid',
    ],
  },
  {
    slug: 'kids-quran',
    title: 'Quran for Kids',
    description:
      'A fun, engaging, and age-appropriate Quran learning experience designed specially for children aged 4–12 with games, stories, and interactive lessons.',
    icon: Star,
    isQuran: true,
    features: [
      'Age 4–12 focused',
      'Gamified learning',
      'Patient & kind tutors',
      'Weekly parent updates',
    ],
  },
  {
    slug: 'short-surahs',
    title: 'Short Surahs Memorization',
    description:
      'Memorize the most commonly recited short Surahs of the Quran used in daily prayers. Ideal for new Muslims and young learners starting their journey.',
    icon: BookMarked,
    isQuran: true,
    features: [
      'Juz Amma (30th para)',
      'Daily Salah surahs',
      'Translation & meaning',
      'Revision-focused system',
    ],
  },
  {
    slug: 'ramadan-intensive',
    title: 'Ramadan Intensive',
    description:
      'A special intensive Quran and Islamic Studies program designed for the blessed month of Ramadan to maximise your spiritual growth and learning.',
    icon: Flame,
    isQuran: true,
    features: [
      'Daily Quran sessions',
      'Night prayer guidance',
      'Tafsir & Duas focus',
      'Special Ramadan schedule',
    ],
  },

  // ─── Academic / Other Courses (isQuran: false) ───────────────────────────
  {
    slug: 'coding',
    title: 'Coding & Programming',
    description:
      'Learn Python, Web Development, and more. Our modern coding curriculum prepares students for the digital world with hands-on projects.',
    icon: Code,
    isQuran: false,
    features: [
      'Python & Web Dev basics',
      'Interactive projects',
      'Beginner to advanced',
      'Industry-standard tools',
    ],
  },
  {
    slug: 'mathematics',
    title: 'Mathematics',
    description:
      'Build a solid mathematical foundation from arithmetic to advanced calculus. Tailored lessons for school, college, and competitive exams.',
    icon: Calculator,
    isQuran: false,
    features: [
      'Arithmetic to calculus',
      'Exam preparation',
      'Problem-solving focus',
      'Flexible pacing',
    ],
  },
  {
    slug: 'science',
    title: 'Science & Chemistry',
    description:
      'Explore the wonders of science with engaging, structured lessons. Our tutors make complex concepts easy and fun to understand.',
    icon: TestTube,
    isQuran: false,
    features: [
      'Physics, Chemistry & Biology',
      'Lab concept explanations',
      'GCSE / O-Level prep',
      'Visual learning aids',
    ],
  },
  {
    slug: 'c-programming',
    title: 'C Programming',
    description: 'Learn the fundamentals of C language, memory management, and building efficient programs.',
    icon: Code,
    isQuran: false,
    features: [
      'Syntax & semantics',
      'Pointers & memory',
      'File I/O',
      'Project-based learning',
    ],
  },
  {
    slug: 'cpp-programming',
    title: 'C++ Programming',
    description: 'Master modern C++ with object-oriented concepts, STL, and advanced features.',
    icon: Code,
    isQuran: false,
    features: [
      'OOP',
      'STL containers',
      'Templates',
      'Performance optimization',
    ],
  },
  {
    slug: 'nodejs-backend',
    title: 'Node.js Backend Development',
    description: 'Build scalable server-side applications with Node.js, Express, and REST APIs.',
    icon: Layers,
    isQuran: false,
    features: [
      'Express framework',
      'Database integration',
      'Authentication',
      'Deployment',
    ],
  },
  {
    slug: 'php-laravel',
    title: 'PHP Laravel Backend',
    description: 'Develop robust web applications using Laravel, MVC pattern, and artisan tooling.',
    icon: Layers,
    isQuran: false,
    features: [
      'Eloquent ORM',
      'Blade templating',
      'Routing & middleware',
      'Testing',
    ],
  },
  {
    slug: 'react-frontend',
    title: 'React.js Frontend Development',
    description: 'Create modern UI with React, Tailwind CSS, and TypeScript for type safety.',
    icon: Feather,
    isQuran: false,
    features: [
      'React hooks',
      'Tailwind styling',
      'TypeScript types',
      'Component architecture',
    ],
  },
];
