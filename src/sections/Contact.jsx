import React from 'react';

function Contact({ id }) {
  const contactInfo = {
    email: 'diyajindal77@gmail.com',
    linkedin: 'https://www.linkedin.com/in/diya-jindal-8a801a288/',
    github: 'https://github.com/Diyajindal1106',
  };

  return (
    <section id={id} className="section py-20 bg-navy-charcoal text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="text-xl mb-12 text-gray-300">
          I'm currently seeking new opportunities and connections. My inbox is always open!
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <a
            href={`mailto:${contactInfo.email}`}
            className="contact-link"
          >
            <span className="text-2xl mr-2">📧</span> Email Me
          </a>
          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            <span className="text-2xl mr-2">🔗</span> LinkedIn
          </a>
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            <span className="text-2xl mr-2">🐙</span> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;