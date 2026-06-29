import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CourseCard from './CourseCard';
import { coursesData } from '../data/coursesData';


const OtherCourses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // Load static courses immediately as fallback
    const fallbackCourses = coursesData.filter(course => !course.isQuran);
    setCourses(fallbackCourses);
    setTimeout(() => checkScroll(), 100);

    // Fetch from backend
    fetch('http://localhost:5000/api/courses')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          const dbAcademicCourses = data.data.filter(course => !course.isQuran);

          if (dbAcademicCourses.length > 0) {
            setCourses(dbAcademicCourses);

            setTimeout(() => {
              checkScroll();
            }, 100);
          }
        }
      })
      .catch(err => {
        console.warn('Unable to reach backend. Using static fallback for academic courses:', err.message);
      });
  }, []);

  const academicCourses = courses;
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

    if (!el) return;

    const updateScroll = () => {
      if (!scrollRef.current) return;

      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;

      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
    };

    el.addEventListener("scroll", updateScroll);
    window.addEventListener("resize", updateScroll);

    // Initial render
    requestAnimationFrame(updateScroll);

    // Courses render hone ke baad dobara calculate kare
    const timer = setTimeout(updateScroll, 100);

    return () => {
      el.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      clearTimeout(timer);
    };
  }, [courses]);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="other-courses" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary-600 font-semibold tracking-wide uppercase text-sm mb-3">Expand Your Knowledge</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">Other Academic Subjects</h3>
          <p className="text-lg text-gray-600">
            While Quran remains our primary focus, we also provide top-tier tutoring for foundational academic subjects to support comprehensive student development.
          </p>
        </div>

        <div className="relative group/carousel">
          {/* Scroll Left Button */}
          <button
            onClick={() => handleScroll('left')}
            className={`absolute left-2 md:left-0 top-1/2 -translate-y-1/2 md:-translate-x-1/2 z-20 bg-white text-gray-800 hover:text-secondary-600 w-12 h-12 rounded-full flex items-center justify-center shadow-lg border border-gray-100 transition-all duration-300 hover:scale-110 ${!canScrollLeft ? 'opacity-0 pointer-events-none' : 'opacity-0 pointer-events-none group-hover/carousel:opacity-100 group-hover/carousel:pointer-events-auto'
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
            {academicCourses.map((course, index) => (
              <div
                key={index}
                className="snap-start shrink-0 w-full md:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] h-auto flex"
              >
                <div className="w-full flex">
                  <CourseCard
                    slug={course.slug}
                    title={course.title}
                    description={course.description}
                    icon={course.icon}
                    features={course.features}
                    isQuran={false}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Right Button */}
          <button
            onClick={() => handleScroll('right')}
            className={`absolute right-2 md:right-0 top-1/2 -translate-y-1/2 md:translate-x-1/2 z-20 bg-white text-gray-800 hover:text-secondary-600 w-12 h-12 rounded-full flex items-center justify-center shadow-lg border border-gray-100 transition-all duration-300 hover:scale-110 ${!canScrollRight ? 'opacity-0 pointer-events-none' : 'opacity-0 pointer-events-none group-hover/carousel:opacity-100 group-hover/carousel:pointer-events-auto'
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

export default OtherCourses;
