import React from 'react';

const placeholderProjects = [
  {
    name: 'E-commerce Platform',
    description: 'A full-stack solution featuring user authentication, product catalogs, and a secure payment gateway. Built with React and Node.js.',
    github: '#', 
    live: '#',   
  },
  {
    name: 'React Task Manager',
    description: 'A highly responsive front-end application built with React and Advanced CSS for efficient task tracking and management.',
    github: '#', 
    live: '#',   
  },
  {
    name: 'C++ Data Structure Utility',
    description: 'A command-line tool developed in C++ showcasing implementation of core data structures like linked lists and binary trees.',
    github: '#',
    live: '#',
  },
];

function ProjectCard({ project }) {
    // Utility classes replaced with raw Tailwind classes for CDN compatibility.
    return (
        <div className="bg-white p-6 rounded-lg shadow-xl hover:shadow-2xl transition duration-500 border-t-4 border-soft-gold flex flex-col justify-between">
            <h3 className="text-2xl font-semibold text-navy-charcoal mb-3">{project.name}</h3>
            <p className="text-gray-600 mb-4">{project.description}</p>
            <div className="project-links mt-auto pt-4">
                <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-4 py-2 text-sm font-semibold rounded-full transition duration-300 mt-2 inline-block bg-navy-charcoal text-white hover:bg-gray-700 mr-2"
                >
                    GitHub Repo
                </a>
                <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-4 py-2 text-sm font-semibold rounded-full transition duration-300 mt-2 inline-block bg-soft-gold text-white hover:bg-opacity-80"
                >
                    Live Demo
                </a>
            </div>
        </div>
    );
}

function Projects({ id }) {
  return (
    <section id={id} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-navy-charcoal mb-12 text-center">
          Portfolio Highlights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {placeholderProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
        <p className="text-center text-gray-500 italic mt-12">
            *All links are placeholders and will be updated with live projects soon!
        </p>
      </div>
    </section>
  );
}

export default Projects;