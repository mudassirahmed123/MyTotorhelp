import React from 'react';
import * as Icons from 'lucide-react';

const CourseCard = ({ slug, title, description, icon, features, isQuran }) => {
  const IconComponent = typeof icon === 'string'
    ? (Icons[icon] || Icons.BookOpen)
    : (icon || Icons.BookOpen);

  return (
    <div
      className={`w-full group relative overflow-hidden rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col text-left ${isQuran
        ? 'bg-gradient-to-br from-primary-50 to-white border-2 border-primary-100'
        : 'bg-white border border-gray-100 shadow-lg'
        }`}
    >
      {isQuran && (
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary-100/50 opacity-50 blur-2xl group-hover:bg-primary-200 transition-colors pointer-events-none" />
      )}

      <div className="relative z-10 flex flex-col h-full">
        <div
          className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl shadow-sm ${isQuran ? 'bg-primary-600 text-white' : 'bg-secondary-50 text-secondary-600'
            }`}
        >
          <IconComponent size={28} />
        </div>

        <h3 className="mb-3 font-heading text-2xl font-bold text-gray-900">
          {title}
        </h3>

        <p className="mb-6 text-gray-600 leading-relaxed flex-grow font-normal">
          {description}
        </p>

        {features && (
          <ul className="mb-8 space-y-3 p-0">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center text-sm text-gray-600 font-normal">
                <div className={`mr-3 h-1.5 w-1.5 rounded-full shrink-0 ${isQuran ? 'bg-primary-500' : 'bg-secondary-500'}`} />
                {feature}
              </li>
            ))}
          </ul>
        )}


      </div>
    </div>
  );
};

export default CourseCard;
