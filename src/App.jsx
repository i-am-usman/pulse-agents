import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import AsmaEngine from './components/AsmaEngine';
import Contact from './components/Contact';
import Background from './components/Background'; // Ensure this path is correct
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import Portfolio from './components/Portfolio'; 
import About from './components/About'; 

function App() {
  return (
    // The "relative" class here is crucial so the "fixed" background stays behind the content
    <div className="relative min-h-screen text-white font-['Inter']">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <AsmaEngine />
        <Portfolio />
        <About />
        <Pricing />
        <Faq/>
        <Contact />
      </main>
      <footer className="bg-[#0B0C10]/80 border-t border-[#1F2833] py-8 text-center backdrop-blur-md">
        <p className="text-[#C5C6C7] text-sm">
          &copy; {new Date().getFullYear()} Pulse Agents. High-End MERN Stack Architecture | Multi-Agent AI Workflows.
        </p>
      </footer>
    </div>
  );
}

export default App;