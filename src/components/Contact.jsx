import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Initialize <span className="text-[#66FCF1]">Connection</span>
          </h2>
          <p className="text-[#C5C6C7] text-lg">
            Stop throwing human hours at software problems. Upgrade to an autonomous architecture. Book a discovery call today.
          </p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-[#1F2833]/40 border border-[#1F2833] p-8 rounded-xl backdrop-blur-md"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-xs font-medium text-[#C5C6C7] uppercase tracking-wider mb-2">Corporate Email</label>
              <motion.input 
                whileFocus={{ borderColor: "#66FCF1", boxShadow: "0px 0px 8px rgba(102, 252, 241, 0.2)" }}
                type="email" 
                className="w-full bg-[#0B0C10]/50 border border-[#1F2833] rounded-lg px-4 py-3 text-white focus:outline-none transition-colors"
                placeholder="cto@enterprise.com"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#C5C6C7] uppercase tracking-wider mb-2">Company Name</label>
              <motion.input 
                whileFocus={{ borderColor: "#66FCF1", boxShadow: "0px 0px 8px rgba(102, 252, 241, 0.2)" }}
                type="text" 
                className="w-full bg-[#0B0C10]/50 border border-[#1F2833] rounded-lg px-4 py-3 text-white focus:outline-none transition-colors"
                placeholder="Acme Corp"
              />
            </div>
          </div>
          
          <div className="mb-8">
            <label className="block text-xs font-medium text-[#C5C6C7] uppercase tracking-wider mb-2">Operational Bottleneck</label>
            <motion.textarea 
              whileFocus={{ borderColor: "#66FCF1", boxShadow: "0px 0px 8px rgba(102, 252, 241, 0.2)" }}
              rows="4" 
              className="w-full bg-[#0B0C10]/50 border border-[#1F2833] rounded-lg px-4 py-3 text-white focus:outline-none transition-colors"
              placeholder="Briefly describe the workflow you need automated..."
            ></motion.textarea>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02, boxShadow: "0px 0px 20px rgba(102, 252, 241, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-[#66FCF1] text-[#0B0C10] font-bold uppercase tracking-wider rounded-lg transition-transform"
          >
            Deploy Inquiry
          </motion.button>
        </motion.form>
        
      </div>
    </section>
  );
};

export default Contact;