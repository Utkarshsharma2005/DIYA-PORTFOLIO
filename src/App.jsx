import './styles/Global.css';
import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Qualifications from './sections/Qualifications';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      {/* The Header is fixed at the top */}
      <Header />
      
      <main>
        {/* All content sections are rendered here in order */}
        
        {/* Hero doesn't need an ID since the link targets the top of the page */}
        <Hero />
        
        {/* Sections use an 'id' prop which allows the navbar links to smoothly scroll to them */}
        <About id="about" />
        <Qualifications id="qualifications" />
        <Skills id="skills" />
        <Projects id="projects" />
        <Contact id="contact" />
      </main>
      
      {/* The Footer is at the very bottom */}
      <Footer />
    </>
  );
}

export default App;