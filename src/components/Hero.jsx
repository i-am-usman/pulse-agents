import { motion } from 'framer-motion';

const Hero = () => {
  // Framer Motion Variants for sharp, staggered animations
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      
      {/* Background Pulse Effect (Subtle) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[600px] h-[600px] bg-[#66FCF1] rounded-full blur-[150px] opacity-20 pointer-events-none"
      />

      <motion.div 
        variants={container} 
        initial="hidden" 
        animate="show" 
        className="relative z-10 text-center px-6"
      >
        <motion.h1 
          variants={item}
          className="text-5xl md:text-7xl font-bold text-white tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Pulse <span className="text-[#66FCF1]"> Agents</span>
        </motion.h1>
        
        <motion.p 
          variants={item}
          className="mt-6 text-xl text-[#C5C6C7] max-w-2xl mx-auto"
        >
          Engineering the Autonomous Enterprise. We build AI-native software and multi-agent workflows at hyper-velocity.
        </motion.p>
        
        <motion.button 
          variants={item}
          whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(102, 252, 241, 0.4)" }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 px-8 py-4 bg-transparent border border-[#66FCF1] text-[#66FCF1] font-semibold rounded-lg transition-colors hover:bg-[#66FCF1] hover:text-[#0B0C10]"
        >
          Book a Discovery Call
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;