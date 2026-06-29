import React from 'react';
import { CheckCircle2, ChevronRight, GraduationCap, Map, Book, Clock, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const offers = [
  "One on One Tutoring",
  "24/7 Unique Concierge",
  "Affordable Prices",
  "Weekly Reports For Parents To Track Progress",
  "Expert Tutors",
  "Class Reminders",
  "Easy Collaboration",
  "Access To Recorded Sessions",
  "Flexible Schedule",
  "Easy Billing"
];

const Pricing = () => {
  return (
    <div className="pt-40 md:pt-52 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gray-50 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary-100/40 blur-3xl" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary-100/40 blur-3xl" />
          <svg className="absolute top-10 right-10 text-secondary-300 opacity-50 w-32 h-32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 90 Q 30 10, 90 10" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" fill="none" />
            <circle cx="90" cy="10" r="3" fill="currentColor" />
          </svg>
          <svg className="absolute bottom-10 left-10 text-primary-300 opacity-50 w-32 h-32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 10 Q 50 80, 90 90" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" fill="none" />
            <circle cx="10" cy="10" r="3" fill="currentColor" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-lg font-semibold text-gray-500 uppercase tracking-[0.2em] mb-6"
          >
            Pricing
          </motion.h3>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold font-heading text-gray-900 mb-8 leading-tight"
          >
            Get Started As Low As<br />
            <span className="text-primary-600">$4.5 Per Session</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Affordable, high-quality 30-minute sessions tailored to your learning goals.
          </motion.p>
        </div>
      </section>

      {/* Main Content & Offers */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 relative">

            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-8 lg:pr-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold font-heading text-gray-900 mb-12 leading-tight">
                Mytutorhelp Offers
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12 mb-16">
                {offers.map((offer, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <CheckCircle2 className="text-primary-500 mt-0.5 flex-shrink-0" size={24} />
                    <span className="text-gray-700 font-medium text-lg">{offer}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#f4cb63] hover:bg-[#eab308] text-gray-900 px-8 py-4 rounded-xl font-bold text-lg transition-transform transform hover:scale-105 shadow-xl shadow-yellow-500/20"
              >
                Book free demo
              </Link>
            </motion.div>

            {/* Right Illustration Area */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-4 relative h-full min-h-[350px] flex items-end justify-center lg:justify-end mt-12 lg:mt-0"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-gray-50 to-primary-50 rounded-[3rem] -z-10"></div>

              {/* Composite SVG Illustration replacing raw image */}
              <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
                {/* Winding path */}
                <svg className="absolute w-full h-full text-gray-300" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 20 180 Q 50 180, 50 140 T 100 100 T 150 60 T 180 20" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path d="M 20 180 Q 50 180, 50 140 T 100 100 T 150 60 T 180 20" stroke="currentColor" strokeWidth="4" strokeDasharray="8 8" fill="none" className="text-primary-300 animate-pulse" />
                </svg>

                {/* Floating Elements */}
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute bottom-[10%] left-[10%] bg-white p-4 rounded-2xl shadow-xl border border-gray-100">
                  <Book className="text-primary-500" size={32} />
                </motion.div>

                <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-[40%] left-[25%] bg-white p-3 rounded-2xl shadow-xl border border-gray-100 text-gray-700 font-bold">
                  $4.5
                </motion.div>

                <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 3.5, repeat: Infinity }} className="absolute top-[20%] right-[30%] bg-white p-4 rounded-2xl shadow-xl border border-gray-100">
                  <Clock className="text-secondary-500" size={32} />
                </motion.div>

                <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2.5, repeat: Infinity }} className="absolute bottom-[30%] right-[10%] bg-white p-4 rounded-2xl shadow-xl border border-gray-100">
                  <Video className="text-primary-600" size={32} />
                </motion.div>

                <div className="absolute top-0 right-0 bg-primary-600 p-6 rounded-3xl shadow-2xl shadow-primary-600/30 transform transition-transform hover:scale-105">
                  <GraduationCap className="text-white" size={48} />
                </div>

                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-2 rounded-full font-medium shadow-lg">
                  Start Your Journey
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 pb-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-[3rem] p-16 md:p-24 text-center border border-gray-100 shadow-sm"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-gray-900 mb-8">
              Are You Ready To Start Learning?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-xl leading-relaxed">
              You'll have everything you need to achieve your academic goals. So, are you ready to get started and reach your full potential? Let's begin!
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6">
              <Link
                to="/contact"
                className="bg-[#4a6b9c] hover:bg-[#3b5982] text-white px-8 py-4 rounded-xl font-medium text-lg transition-transform transform hover:scale-105 shadow-xl shadow-blue-900/20"
              >
                Book A Free Demo
              </Link>
              <Link
                to="/contact"
                className="bg-[#f4cb63] hover:bg-[#eab308] text-gray-900 px-8 py-4 rounded-xl font-medium text-lg transition-transform transform hover:scale-105 shadow-xl shadow-yellow-500/20"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Pricing;
