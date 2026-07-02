import { motion, AnimatePresence } from 'framer-motion';

const ClientLoginModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        // This is the updated line that forces dead-center alignment
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[30vh]">
          
          {/* Frosted Glass Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#07080d]/80 backdrop-blur-sm cursor-pointer"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md p-8 bg-[#0B0C10] border border-[#66FCF1]/30 rounded-2xl shadow-[0_0_40px_rgba(102,252,241,0.15)] overflow-hidden"
          >
            {/* Subtle internal neon glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#66FCF1]/10 rounded-full blur-[60px] -z-10" />

            <h3 className="text-2xl font-display font-bold text-white mb-4">
              Restricted <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#66FCF1] to-[#4d127a]">Access</span>
            </h3>

            <p className="text-[#C5C6C7] mb-8 leading-relaxed font-sans">
              The Pulse Agents Client Portal is currently restricted to active enterprise partners. Please book a discovery call to request architecture access.
            </p>

            <div className="flex justify-end items-center space-x-4">
              <button
                onClick={onClose}
                className="px-5 py-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                Dismiss
              </button>
              <button
                onClick={() => {
                  onClose();
                  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2 text-sm bg-[#66FCF1] text-[#07080d] font-bold rounded-lg hover:bg-white transition-all shadow-[0_0_15px_rgba(102,252,241,0.4)]"
              >
                Book Discovery Call
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ClientLoginModal;