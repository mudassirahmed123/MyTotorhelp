import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, BookOpen, Code, Calculator, TestTube } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    title: 'Begin Your Spiritual Journey',
    subtitle: 'Learn Quran with Expert Tutors',
    description: 'Master Tajweed, memorize the Holy Quran, and deeply understand its teachings from the comfort of your home.',
    image: '/hero_quran.png',
    type: 'quran',
    icon: BookOpen,
    cta: 'Start Learning Quran',
    color: 'bg-primary-600',
  },
  {
    id: 2,
    title: 'Hifz & Noorani Qaida',
    subtitle: 'Step-by-Step Guidance for All Ages',
    description: 'Our structured programs ensure proper pronunciation and solid memorization for children and adults.',
    image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=1920',
    type: 'quran',
    icon: BookOpen,
    cta: 'Explore Quran Courses',
    color: 'bg-primary-600',
  },
  {
    id: 3,
    title: 'Tajweed & Basic Rules',
    subtitle: 'Learn the rules of Tajweed and basic Quran reading with our expert tutors.',
    description: 'Tajweed Course helps you learn the correct pronunciation and rules of Quran recitation in a simple and easy way.',
    image: '/slider3.png',
    type: 'quran',
    icon: BookOpen,
    cta: 'Explore Quran Courses',
    color: 'bg-primary-600',
  },
  {
    id: 4,
    title: 'Unlock Your Future',
    subtitle: 'Modern Coding Classes',
    description: 'Learn Python, Web Development, and essential programming skills to thrive in the digital age.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1920',
    type: 'coding',
    icon: Code,
    cta: 'Start Coding Now',
    color: 'bg-secondary-600',
  },
  {
    id: 5,
    title: 'Master Numbers',
    subtitle: 'Comprehensive Mathematics',
    description: 'From basic arithmetic to advanced calculus, build a strong foundation in Mathematics with our experts.',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=1920',
    type: 'math',
    icon: Calculator,
    cta: 'Improve Math Skills',
    color: 'bg-secondary-600',
  },
  {
    id: 6,
    title: 'Explore the Elements',
    subtitle: 'Interactive Chemistry',
    description: 'Understand the building blocks of science through our engaging and structured Chemistry courses.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1920',
    type: 'chemistry',
    icon: TestTube,
    cta: 'Discover Chemistry',
    color: 'bg-secondary-600',
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  return (
    <div className="relative h-[100vh] w-full overflow-hidden bg-gray-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {/* Background Image with Overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          <div
            className={`absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent ${slides[current].type === 'quran' ? 'mix-blend-multiply' : ''
              }`}
          />
          {slides[current].type === 'quran' && (
            <div className="absolute inset-0 bg-primary-900/40 mix-blend-overlay" />
          )}

          {/* Content */}
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="max-w-2xl text-white pt-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="flex items-center gap-3 mb-4"
              >
                <span className={`p-2 rounded-lg ${slides[current].color}`}>
                  {React.createElement(slides[current].icon, { size: 24, className: "text-white" })}
                </span>
                <span className="uppercase tracking-widest text-sm font-semibold text-gray-300">
                  {slides[current].subtitle}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight text-white"
              >
                {slides[current].title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl"
              >
                {slides[current].description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="flex flex-wrap items-center gap-4"
              >
                <button
                  className={`${slides[current].color} hover:opacity-90 text-white px-8 py-4 rounded-full font-medium text-lg transition-transform transform hover:scale-105 shadow-xl flex items-center gap-2`}
                >
                  {slides[current].cta}
                  <ChevronRight size={20} />
                </button>
                <Link
                  to="/contact"
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-medium text-lg transition-transform transform hover:scale-105 shadow-xl flex items-center gap-2"
                >
                  Free Demo
                  <ChevronRight size={20} />
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-10 right-10 gap-4 z-20 hidden md:flex">
        <button
          onClick={prevSlide}
          className="p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-all transform hover:scale-110"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="p-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-all transform hover:scale-110"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`transition-all duration-500 rounded-full ${current === index
              ? 'bg-primary-400 w-10 h-3'
              : 'bg-white/50 hover:bg-white w-3 h-3'
              }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
