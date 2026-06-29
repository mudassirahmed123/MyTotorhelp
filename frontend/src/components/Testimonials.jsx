import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';

const staticTestimonials = [
  {
    name: 'Sarah Rahman',
    role: 'Parent of 2 Kids',
    content: 'The Quran teachers are incredibly patient. My kids have started reading the Noorani Qaida fluently in just a few months. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Ahmed Abdullah',
    role: 'Adult Learner',
    content: 'I always wanted to improve my Tajweed but struggled to find the right tutor. Mytutorhelp connected me with an amazing teacher. The classes are super convenient.',
    rating: 5,
  },
  {
    name: 'Zainab Ali',
    role: 'Parent',
    content: 'Besides the excellent Quran classes, my son is also taking coding lessons. It is great to have both spiritual and modern education on one platform.',
    rating: 5,
  },
];

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState(staticTestimonials);

  useEffect(() => {
    fetch('http://localhost:5000/api/testimonials')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data && data.data.length > 0) {
          setTestimonials(data.data);
        }
      })
      .catch(err => {
        console.warn('Using static fallback for testimonials:', err.message);
      });
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-primary-900 border-t border-primary-800 text-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 rounded-full blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-500 rounded-full blur-3xl opacity-20 transform -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-300 font-semibold tracking-wide uppercase text-sm mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold mb-6">What Parents Are Saying</h3>
          <p className="text-lg text-primary-100">
            Don't just take our word for it. Hear from the parents and students who have experienced our platform firsthand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <div key={test.id || index} className="bg-primary-950/50 backdrop-blur-sm border border-primary-800 p-8 rounded-2xl relative">
              <Quote className="absolute top-6 right-6 text-primary-800 opacity-50" size={48} />
              <div className="flex gap-1 mb-6">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-accent-500 text-accent-500" />
                ))}
              </div>
              <p className="text-gray-300 mb-8 relative z-10 leading-relaxed italic">
                "{test.content}"
              </p>
              <div>
                <h4 className="font-bold text-white font-heading">{test.name}</h4>
                <p className="text-sm text-primary-400">{test.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

