import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Research from './components/Research';
import Projects from './components/Projects';
import Experience from './components/Experience';
import TechStack from './components/TechStack';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <div className="bg-canvas" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Research />
        <Projects />
        <Experience />
        <TechStack />
      </main>

      <Contact />
    </>
  );
}

export default App;
