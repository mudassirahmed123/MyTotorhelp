import React from 'react';
import HeroSlider from '../components/HeroSlider';
import QuranCourses from '../components/QuranCourses';
import OtherCourses from '../components/OtherCourses';
import TeamSection from '../components/TeamSection';
import Testimonials from '../components/Testimonials';

const Home = () => {
  return (
    <>
      <HeroSlider />
      <QuranCourses />
      <OtherCourses />
      <TeamSection />
      <Testimonials />
    </>
  );
};

export default Home;
