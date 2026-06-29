import React from 'react';
import { BookOpen, MapPin, Phone, Mail, Globe, MessageCircle, } from 'lucide-react';
import { FaInstagram, FaTwitter, FaFacebook, FaTiktok, FaLinkedin, FaWhatsapp } from "react-icons/fa";



const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 border-t border-gray-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2">
              <img src="/logo.png" alt="Mytutorhelp" className="h-14 w-auto object-contain bg-white rounded-xl py-2 px-3" />
            </a>
            <p className="text-gray-400 leading-relaxed">
              Empowering minds with quality education. Join us to start your spiritual journey with Quran or master modern subjects.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/mytutorhelp/" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <FaInstagram size={30} />
              </a>
              {/* <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <FaTwitter size={20} />
              </a> */}
              <a href="https://www.facebook.com/profile.php?id=61579919521159" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="https://www.linkedin.com/in/mytutor-help-931198386/" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <FaLinkedin size={20} />
              </a>
              <a href="https://wa.me/923285599661" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <FaWhatsapp size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold font-heading text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Home</a></li>
              <li><a href="#quran-courses" className="hover:text-primary-400 transition-colors">Quran Courses</a></li>
              <li><a href="#other-courses" className="hover:text-primary-400 transition-colors">Other Subjects</a></li>
              <li><a href="#teachers" className="hover:text-primary-400 transition-colors">Our Teachers</a></li>
              <li><a href="#testimonials" className="hover:text-primary-400 transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-white font-bold font-heading text-lg mb-6">Our Courses</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Madani Qaida</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Nazra Quran</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Hifz Program</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Modern Coding</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Mathematics</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold font-heading text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-500 mt-1 flex-shrink-0" size={20} />
                <span>Lahore Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary-500 flex-shrink-0" size={20} />
                <span>+92 328 5599661</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary-500 flex-shrink-0" size={20} />
                <span>mytutorhelpofficial@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-800 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-xl font-bold font-heading text-white mb-2">Ready to start?</h4>
            <p className="text-gray-400">Boo1 your first Quran class today and get a 3-day free trial.</p>
          </div>
          <a href="/contact"
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-bold whitespace-nowrap transition-transform transform hover:scale-105">
            Contact us for Quran classes
          </a>
        </div>
      </div>

      <div className="border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Mytutorhelp Academy. All rights reserved.</p>
          <div className="flex gap-6 items-center">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span className="text-gray-700">|</span>
            <a
              href="/admin/login"
              className="text-gray-600 hover:text-gray-400 transition-colors text-xs"
              title="Admin Panel"
            >
              Admin Login
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
