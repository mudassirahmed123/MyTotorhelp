import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, User, BookOpen, CheckCircle2, XCircle, X } from 'lucide-react';
import { coursesData } from '../data/coursesData';

const ContactUs = () => {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ loading: false, success: false, error: null });
  const [modal, setModal] = useState({
    isOpen: false,
    type: 'success',
    title: '',
    message: ''
  });

  useEffect(() => {
    // Initial static fallback
    setCourses(coursesData);

    // Fetch dynamic list from server
    fetch('http://localhost:5000/api/courses')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data && data.data.length > 0) {
          setCourses(data.data);
        }
      })
      .catch(err => {
        console.warn('Unable to fetch courses for contact form, using fallback:', err.message);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({ loading: false, success: true, error: null });
        setModal({
          isOpen: true,
          type: 'success',
          title: 'Demo Booked Successfully!',
          message: data.message || 'Thank you! Your request for a Free Demo has been submitted. We will contact you shortly.'
        });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        const errMsg = data.error ? `${data.message}\n\nDetails: ${data.error}` : data.message;
        throw new Error(errMsg || 'Failed to submit request.');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      setStatus({ loading: false, success: false, error: err.message });
      setModal({
        isOpen: true,
        type: 'error',
        title: 'Submission Failed',
        message: err.message || 'Could not connect to the server. Please make sure the backend is running and try again.'
      });
    }
  };



  return (
    <section id="contact" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary-100/50 blur-3xl"></div>
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[40%] rounded-full bg-secondary-100/50 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-4"
          >
            <span className="bg-primary-100 text-primary-600 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase flex items-center gap-2">
              <MessageSquare size={16} />
              Get In Touch
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-heading text-gray-900 mb-4"
          >
            Book Your <span className="text-primary-600">Free Demo</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Have questions or want to try our classes? Reach out to us and our team will get back to you immediately.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-primary-600 rounded-3xl p-8 md:p-10 text-white shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-900 opacity-20 rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl"></div>

            <h3 className="text-3xl font-bold font-heading mb-6 relative z-10">Contact Information</h3>
            <p className="text-primary-100 mb-10 text-lg relative z-10">
              Fill out the form and our team will get back to you within 24 hours to schedule your free demo class.
            </p>

            <div className="space-y-8 relative z-10">
              <div className="flex items-start gap-4">
                <div className="bg-primary-500/50 p-3 rounded-xl">
                  <Phone size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-primary-200 font-medium mb-1">Call Us Directly</p>
                  <p className="text-xl font-semibold">+92 328 5599661</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-500/50 p-3 rounded-xl">
                  <Mail size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-primary-200 font-medium mb-1">Email Address</p>
                  <p className="text-sm sm:text-lg font-semibold">mytutorhelpofficial@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-500/50 p-3 rounded-xl">
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-primary-200 font-medium mb-1">Location</p>
                  <p className="text-xl font-semibold">Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User size={18} className="text-gray-400" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-600 focus:border-transparent transition-all outline-none"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail size={18} className="text-gray-400" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-600 focus:border-transparent transition-all outline-none"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone size={18} className="text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-600 focus:border-transparent transition-all outline-none"
                      placeholder="+1 (234) 567-890"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Course of Interest</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <BookOpen size={18} className="text-gray-400" />
                    </div>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-600 focus:border-transparent transition-all outline-none appearance-none text-gray-900"
                    >
                      <option value="" disabled>Select a course...</option>
                      {courses.map((course) => (
                        <option key={course.id || course.slug} value={course.title}>
                          {course.title}
                        </option>
                      ))}
                      <option value="Other">Other / General Inquiry</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-600 focus:border-transparent transition-all outline-none resize-none"
                  placeholder="Tell us about what you're looking to learn..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} className={status.loading ? "animate-spin" : ""} />
                {status.loading ? 'Sending...' : 'Send Request'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Custom Alert Modal */}
      <AnimatePresence>
        {modal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModal({ ...modal, isOpen: false })}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-gray-100 z-10 text-center flex flex-col items-center"
            >
              {/* Close button */}
              <button
                onClick={() => setModal({ ...modal, isOpen: false })}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1.5 rounded-full hover:bg-gray-100"
              >
                <X size={20} />
              </button>

              {/* Icon */}
              <div className={`p-4 rounded-full mb-6 ${modal.type === 'success' ? 'bg-secondary-50 text-secondary-600' : 'bg-red-50 text-red-600'
                }`}>
                {modal.type === 'success' ? (
                  <CheckCircle2 size={48} className="stroke-[2.5]" />
                ) : (
                  <XCircle size={48} className="stroke-[2.5]" />
                )}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold font-heading text-gray-900 mb-3">
                {modal.title}
              </h3>

              {/* Message */}
              <p className="text-gray-600 mb-8 leading-relaxed">
                {modal.message}
              </p>

              {/* Action Button */}
              <button
                onClick={() => setModal({ ...modal, isOpen: false })}
                className={`w-full py-3.5 rounded-xl font-semibold transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-md ${modal.type === 'success'
                  ? 'bg-secondary-600 hover:bg-secondary-700 text-white shadow-secondary-500/20'
                  : 'bg-red-600 hover:bg-red-700 text-white shadow-red-500/20'
                  }`}
              >
                {modal.type === 'success' ? 'Awesome!' : 'Try Again'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ContactUs;
