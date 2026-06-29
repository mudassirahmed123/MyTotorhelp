import React, { useMemo, useRef, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TeacherCard = ({ name, subject, description, image, bgColor }) => {
  return (
    <div className="flex flex-col items-center text-center group">
      <div className={`relative w-48 h-48 md:w-56 md:h-56 rounded-t-full pt-6 px-4 mb-6 transition-transform duration-300 group-hover:-translate-y-2 ${bgColor}`}>
        {/* Placeholder image representation based on user's blue/green circular backgrounds */}
        <div className="absolute inset-x-0 bottom-0 top-6 overflow-hidden rounded-t-full">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover object-top filter contrast-125"
          />
        </div>
      </div>
      <h4 className="text-xl font-bold font-heading text-gray-900 mb-1">{name}</h4>
      <p className={`font-semibold tracking-wide text-sm mb-3 uppercase ${subject.toLowerCase().includes('quran') ? 'text-primary-600' : 'text-secondary-600'}`}>
        {subject}
      </p>
      <p className="text-gray-600 max-w-xs text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
};

const staticFallbackTeachers = [
  {
    name: 'Mudassir Ahmed',
    subject: 'Tajweed & Memorization',
    description: 'Specializes in helping children memorize the Quran with engaging and gentle methods.',
    image: '/Mudassir.png',
    bgColor: 'bg-primary-600',
    gender: 'male',
  },
  {
    name: 'Nehal Khan',
    subject: 'Quran & Islamic Studies',
    description: 'Certified with 3+ years of experience teaching Madani Qaida and advanced Tajweed.',
    image: '/Nehal.png',
    bgColor: 'bg-primary-600',
    gender: 'male',
  },
  {
    name: 'Mubashir Javed',
    subject: 'Coding / Web Dev (SR.DEV)',
    description: 'Expert software developer passionate about teaching modern programming languages.',
    image: '/Mubashir.png',
    bgColor: 'bg-primary-600',
    gender: 'male',
  },
  {
    name: 'Nadia Ali',
    subject: 'Quaida & Tajweed',
    description: 'Certified Hafiza with 2+ years of experience teaching Madani Qaida and advanced Tajweed.',
    image: '/Nadia.png',
    bgColor: 'bg-primary-600',
    gender: 'female',
  },
  {
    name: 'Kashan UL Hassan',
    subject: 'Quaida & Tajweed',
    description: 'Certified Hafiza with 2+ years of experience teaching Madani Qaida and advanced Tajweed.',
    image: '/Kashan.png',
    bgColor: 'bg-primary-600',
    gender: 'male',
  },
  {
    name: 'Aisha Rahman',
    subject: 'Quaida & Tajweed',
    description: 'Certified Hafiza with 2+ years of experience teaching Madani Qaida and advanced Tajweed.',
    image: '/Aisha.png',
    bgColor: 'bg-primary-600',
    gender: 'female',
  },
];

const TeamSection = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const genderFilter = searchParams.get('gender');

  const [dbTeachers, setDbTeachers] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/teachers')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data && data.data.length > 0) {
          const mapped = data.data.map(t => ({
            name: t.name,
            subject: t.subject,
            description: t.description,
            image: t.image_url || '/default-teacher.png',
            bgColor: t.bg_color || 'bg-primary-600',
            gender: t.gender || 'male'
          }));
          setDbTeachers(mapped);
        } else {
          // If empty array returned from API, fallback to default static teachers
          setDbTeachers(staticFallbackTeachers);
        }
      })
      .catch(err => {
        console.error('Failed to fetch teachers from API, using fallback:', err);
        setDbTeachers(staticFallbackTeachers);
      });
  }, []);

  const filteredTeachers = useMemo(() => {
    const list = dbTeachers.length > 0 ? dbTeachers : staticFallbackTeachers;
    if (!genderFilter) return list;
    return list.filter(t => t.gender === genderFilter);
  }, [genderFilter, dbTeachers]);

  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll);
      checkScroll();
      window.addEventListener('resize', checkScroll);
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [filteredTeachers]);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };


  return (
    <section id="teachers" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Expert Instructors</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">The Team Behind Your Success</h3>
          <p className="text-lg text-gray-600">
            Learn from passionate educators. Our dedicated team is here to make your learning journey as productive and enjoyable as possible.
          </p>
        </div>

        <div className="relative group/carousel">
          {/* Scroll Left Button */}
          <button
            onClick={() => handleScroll('left')}
            className={`absolute left-2 md:left-0 top-1/2 -translate-y-1/2 md:-translate-x-1/2 z-20 bg-white text-gray-800 hover:text-primary-600 w-12 h-12 rounded-full flex items-center justify-center shadow-lg border border-gray-100 transition-all duration-300 hover:scale-110 ${
              !canScrollLeft ? 'opacity-0 pointer-events-none' : 'opacity-0 pointer-events-none group-hover/carousel:opacity-100 group-hover/carousel:pointer-events-auto'
            }`}
            aria-label="Scroll left"
          >
            <ChevronLeft size={24} />
          </button>

          <div
            ref={scrollRef}
            className="flex overflow-x-auto gap-8 pb-8 snap-x snap-mandatory hide-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {filteredTeachers.map((teacher, index) => (
              <div
                key={index}
                className="snap-start shrink-0 w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] flex justify-center"
              >
                <TeacherCard
                  name={teacher.name}
                  subject={teacher.subject}
                  description={teacher.description}
                  image={teacher.image}
                  bgColor={teacher.bgColor}
                />
              </div>
            ))}
          </div>

          {/* Scroll Right Button */}
          <button
            onClick={() => handleScroll('right')}
            className={`absolute right-2 md:right-0 top-1/2 -translate-y-1/2 md:translate-x-1/2 z-20 bg-white text-gray-800 hover:text-primary-600 w-12 h-12 rounded-full flex items-center justify-center shadow-lg border border-gray-100 transition-all duration-300 hover:scale-110 ${
              !canScrollRight ? 'opacity-0 pointer-events-none' : 'opacity-0 pointer-events-none group-hover/carousel:opacity-100 group-hover/carousel:pointer-events-auto'
            }`}
            aria-label="Scroll right"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
