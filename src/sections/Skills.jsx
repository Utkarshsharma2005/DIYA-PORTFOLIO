import React from 'react';

const frontendSkills = ['HTML5', 'CSS', 'Advanced CSS', 'JavaScript', 'React.js', 'Vite'];
const programmingSkills = ['C', 'C++'];

function Skills({ id }) {
  // Utility classes defined in the previous CSS example (like 'badge', 'frontend-badge') 
  // are replaced here with raw Tailwind classes for CDN compatibility.
  return (
    <section id={id} className="py-20 bg-light-bg">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-navy-charcoal mb-12 text-center">
          Technical Skills
        </h2>
        
        <div className="space-y-10">
          {/* Frontend Group */}
          <div>
            <h3 className="text-2xl font-semibold text-navy-charcoal mb-4 border-b pb-2 border-gray-300">
              Frontend Development & Tools
            </h3>
            <div className="flex flex-wrap gap-3">
              {frontendSkills.map((skill) => (
                <span 
                  key={skill} 
                  className="px-4 py-1 rounded-full text-sm font-semibold shadow-md bg-soft-gold text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Programming Language Group */}
          <div>
            <h3 className="text-2xl font-semibold text-navy-charcoal mb-4 border-b pb-2 border-gray-300">
              Core Programming
            </h3>
            <div className="flex flex-wrap gap-3">
              {programmingSkills.map((skill) => (
                <span 
                  key={skill} 
                  className="px-4 py-1 rounded-full text-sm font-semibold shadow-md bg-navy-charcoal text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;