import { useState } from 'react';
import { motion } from 'framer-motion';
import ClientLoginModal from './ClientLoginModal'; // Import the new modal [cite: 730]

const Navbar = () => {
  // Add state inside your Navbar component to manage the modal visibility [cite: 731]
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    // The navigation bar uses glassmorphism and slides down dynamically when the page loads 
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-40 bg-[#0B0C10]/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center"
    >
      {/* Brand Identity */}
      <div className="flex items-center">
        <span className="text-2xl font-display font-bold text-white tracking-wide">
          Pulse <span className="text-[#66FCF1]">Agents</span>
        </span>
      </div>

      {/* Navigation Links including the newly purposed "About Us" section [cite: 701, 707] */}
      <div className="hidden md:flex items-center space-x-8 text-[#C5C6C7] font-medium font-sans">
        <a href="#services" className="hover:text-[#66FCF1] transition-colors">Services</a>
        <a href="#asma-engine" className="hover:text-[#66FCF1] transition-colors">ASMA Engine</a>
        <a href="#about" className="hover:text-[#66FCF1] transition-colors">About Us</a>
      </div>

      {/* Premium Client Login Button [cite: 731] */}
      <motion.button
        onClick={(e) => {
          e.preventDefault();
          setIsModalOpen(true); // This opens our custom modal instead of the browser alert [cite: 731]
        }}
        whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(102, 252, 241, 0.3)" }}
        whileTap={{ scale: 0.95 }}
        className="px-5 py-2 bg-[#66FCF1]/10 border border-[#66FCF1] text-[#66FCF1] rounded-md font-medium transition-colors hover:bg-[#66FCF1]/20"
      >
        Client Login
      </motion.button>

      {/* Mount the modal at the bottom of the Navbar [cite: 731] */}
      <ClientLoginModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </motion.nav>
  );
};

export default Navbar;