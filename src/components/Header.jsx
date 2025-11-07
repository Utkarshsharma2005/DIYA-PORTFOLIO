import React, { useState } from 'react';

const sections = [
  { name: 'About', href: '#about' },
  { name: 'Quals', href: '#qualifications' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo (Full Name) */}
        <a href="#hero" className="text-xl font-bold tracking-wider text-navy-charcoal hover:text-soft-gold transition duration-300">
          DIYA JINDAL
        </a>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          {sections.map((section) => (
            <a key={section.name} href={section.href} className="text-lg font-medium text-navy-charcoal hover:text-soft-gold transition duration-300">
              {section.name}
            </a>
          ))}
        </nav>

        {/* Hamburger Icon (Mobile) */}
        <button className="md:hidden text-2xl text-navy-charcoal" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-white shadow-inner absolute w-full pb-4">
          {sections.map((section) => (
            <a
              key={section.name}
              href={section.href}
              className="block px-4 py-2 text-navy-charcoal hover:bg-light-bg hover:text-soft-gold"
              onClick={() => setIsOpen(false)}
            >
              {section.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Header;