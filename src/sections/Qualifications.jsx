import React from 'react';

function Qualifications({ id }) {
  return (
    <section id={id} className="section py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="section-title text-4xl font-bold text-center text-navy-charcoal mb-12">
          Academic Journey
        </h2>
        
        <div className="max-w-3xl mx-auto space-y-8">
          {/* BCA Detail */}
          <div className="p-6 border-l-4 border-soft-gold shadow-md hover:shadow-lg transition duration-300 bg-light-bg">
            <h3 className="text-2xl font-semibold text-navy-charcoal">
              BCA (Bachelor of Computer Applications)
            </h3>
            <p className="text-soft-gold font-medium mt-1 mb-2">
              Specialization in Full Stack Development
            </p>
            <p className="text-gray-600">
              *Currently pursuing. Focus areas include modern web architectures, data structures, and advanced database management.
            </p>
          </div>
          
          {/* Placeholder for High School/Other Achievements */}
          <div className="p-6 border-l-4 border-gray-400 shadow-md hover:shadow-lg transition duration-300 bg-light-bg">
            <h3 className="text-xl font-semibold text-navy-charcoal">
              Secondary Education
            </h3>
            <p className="text-gray-600 mt-2">
              Strong foundation in Mathematics and Science, providing a logical base for programming and development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Qualifications;