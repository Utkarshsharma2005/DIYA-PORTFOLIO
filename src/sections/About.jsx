import React from 'react';

function About({ id }) {
  return (
    <section id={id} className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-navy-charcoal mb-4 text-center">
          About Me
        </h2>
        <h3 className="text-xl md:text-2xl text-soft-gold font-medium mb-8 text-center">
          Full Stack Development Enthusiast | BCA Candidate
        </h3>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          I'm Diya Jindal, an ambitious and driven BCA candidate specializing in Full Stack Development. My journey blends a strong academic foundation with a genuine passion for building elegant, user-centric web applications. I thrive on translating complex problems into clean, efficient code.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed">
          Currently, my focus is on mastering the modern frontend stack, including **React.js and Vite**, while maintaining proficiency in backend logic and core programming fundamentals like **C/C++**. I am constantly seeking opportunities to collaborate on impactful projects and leverage new technologies to create seamless digital experiences.
        </p>
      </div>
    </section>
  );
}

export default About;