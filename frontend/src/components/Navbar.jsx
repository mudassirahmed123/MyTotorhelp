import React, { useState, useEffect } from 'react';
import { BookOpen, Menu, X, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTeachers = () => {
    setTimeout(() => {
      const element = document.getElementById('teachers');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Quran Courses', href: '/#quran-courses' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Teachers', href: '/#teachers' },
    { name: 'Testimonials', href: '/#testimonials' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-white/15 backdrop-blur-md shadow-md py-3'
        : 'bg-white/15 backdrop-blur-md py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 z-10 relative">
            <img src="/logo.png" alt="Mytutorhelp" className="h-20 md:h-20 w-auto object-contain -my-8" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              link.name === 'Teachers' ? (
                <div key={link.name} className="relative group">
                  <a
                    href={link.href}
                    className={`font-medium flex items-center transition-colors hover:text-primary-600 ${isScrolled ? 'text-gray-600' : 'text-gray-800'}`}
                  >
                    {link.name} <ChevronDown size={16} className="ml-1" />
                  </a>
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col py-2 z-50">
                    <Link onClick={handleScrollToTeachers} to="/?gender=male#teachers" className="px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 font-medium transition-colors">Male Teachers</Link>
                    <Link onClick={handleScrollToTeachers} to="/?gender=female#teachers" className="px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 font-medium transition-colors">Female Teachers</Link>
                  </div>
                </div>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-medium transition-colors hover:text-primary-600 ${isScrolled ? 'text-gray-600' : 'text-gray-800'
                    }`}
                >
                  {link.name}
                </a>
              )
            ))}
            <Link
              to="/contact"
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-md shadow-primary-500/30"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-primary-600 focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl py-4 flex flex-col space-y-4 px-4">
          {navLinks.map((link) => (
            link.name === 'Teachers' ? (
              <div key={link.name} className="flex flex-col">
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-primary-600 font-medium px-2 py-1"
                >
                  {link.name}
                </a>
                <div className="flex flex-col pl-4 mt-2 border-l-2 border-primary-100 ml-2 space-y-2">
                  <Link
                    to="/?gender=male#teachers"
                    onClick={() => { setIsMobileMenuOpen(false); handleScrollToTeachers(); }}
                    className="text-gray-600 hover:text-primary-600 text-sm font-medium"
                  >
                    Male Teachers
                  </Link>
                  <Link
                    to="/?gender=female#teachers"
                    onClick={() => { setIsMobileMenuOpen(false); handleScrollToTeachers(); }}
                    className="text-gray-600 hover:text-primary-600 text-sm font-medium"
                  >
                    Female Teachers
                  </Link>
                </div>
              </div>
            ) : (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-700 hover:text-primary-600 font-medium px-2 py-1"
              >
                {link.name}
              </a>
            )
          ))}
          <Link
            to="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full text-center bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-medium transition-colors"
          >
            Contact Us for Quran Classes
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
