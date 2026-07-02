import { motion } from 'framer-motion';

const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-[#07080d] overflow-hidden">
      {/* Figma-Style Neon Mesh Glows */}
      {/* Primary Cyber Cyan Glow */}
      <motion.div 
        animate={{ 
          x: [0, 40, 0],
          y: [0, -60, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#66FCF1]/15 rounded-full blur-[140px]"
      />

      {/* Secondary Deep Violet/Pulse Glow to add depth */}
      <motion.div 
        animate={{ 
          x: [0, -50, 0],
          y: [0, 40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-[#4d127a]/30 rounded-full blur-[130px]"
      />

      {/* Structural Linear Grid + Dot Matrix Layer */}
      <div 
        className="absolute inset-0 opacity-40 mix-blend-screen"
        style={{ 
          backgroundImage: `
            linear-gradient(to right, rgba(102, 252, 241, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(102, 252, 241, 0.1) 1px, transparent 1px),
            radial-gradient(rgba(102, 252, 241, 0.6) 1.5px, transparent 1.5px)
          `,
          backgroundSize: '60px 60px, 60px 60px, 60px 60px',
          backgroundPosition: 'center center'
        }}
      />

      {/* Subtle radial vignette to darken the edges and focus attention on your content */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#07080d_85%)]" />
    </div>
  );
};

export default Background;