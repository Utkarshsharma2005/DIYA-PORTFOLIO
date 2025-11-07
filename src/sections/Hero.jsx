import React from 'react';
// 1. Remove the direct import: // import DIYALogo from '../assets/DIYAlogo.svg'; 

function Hero() {
  
  // 2. Use the new, robust URL method to resolve the asset path:
  // This is the most reliable way to handle assets in Vite
  const logoPath = new URL('../assets/DIYAlogo.svg', import.meta.url).href; 

  return (
    <section id="hero" className="min-h-screen pt-24 flex flex-col items-center justify-center bg-light-bg">
      <div className="container mx-auto px-4 text-center">
        
        {/* 3. Render the image using the logoPath variable */}
        <div className="mb-8 w-40 h-40 mx-auto text-soft-gold">
          <img 
            src={logoPath} // Use the robust path here
            alt="Diya Jindal Developer Logo" 
            className="w-full h-full" 
          />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-navy-charcoal mb-4">
          Hello, I'm Diya Jindal
        </h1>
        <p className="text-2xl md:text-3xl text-gray-700 font-light mb-8">
          Full Stack Developer | BCA Candidate
        </p>
        <a 
          href="#projects" 
          className="inline-block px-8 py-3 text-lg font-semibold text-white bg-soft-gold rounded-full hover:bg-opacity-80 transition duration-300 shadow-lg"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}

export default Hero;