import { motion } from 'framer-motion';

const Pricing = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative w-full py-24 bg-transparent" id="pricing">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Engagement <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#66FCF1] to-[#4d127a]">Models</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#C5C6C7] max-w-2xl mx-auto text-lg"
          >
            From rapid prototyping to dedicated AI engineering pods, we scale alongside your enterprise.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Tier 1: The Launchpad */}
          <motion.div variants={cardVariants} className="relative p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-[#66FCF1]/50 transition-colors group">
            <h3 className="text-2xl font-display font-bold text-white mb-2">The Launchpad</h3>
            <p className="text-[#66FCF1] text-sm font-bold uppercase tracking-wider mb-6">Fixed-Scope MVP</p>
            <p className="text-[#C5C6C7] mb-8 min-h-[80px]">Tailored for seed-stage startups requiring venture-ready MERN stack applications launched in weeks.</p>
            <ul className="space-y-4 mb-8">
              {['Full-Stack MERN Architecture', 'Core Database Schema', 'Basic API Integrations', '1 Month Delivery Cycle'].map((feature, idx) => (
                <li key={idx} className="flex items-center text-sm text-gray-300">
                  <span className="text-[#66FCF1] mr-3">▹</span> {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-lg border border-[#66FCF1] text-[#66FCF1] font-bold hover:bg-[#66FCF1] hover:text-[#07080d] transition-all">
              Scope Your MVP
            </button>
          </motion.div>

          {/* Tier 2: The Accelerator (Highlighted) */}
          <motion.div variants={cardVariants} className="relative p-8 rounded-2xl bg-gradient-to-b from-[#66FCF1]/10 to-transparent border border-[#66FCF1]/40 backdrop-blur-md transform md:-translate-y-4 shadow-[0_0_30px_rgba(102,252,241,0.15)]">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#66FCF1] text-[#07080d] px-4 py-1 rounded-full text-xs font-bold tracking-widest">
              MOST POPULAR
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">The Accelerator</h3>
            <p className="text-[#66FCF1] text-sm font-bold uppercase tracking-wider mb-6">Dedicated AI Pod</p>
            <p className="text-[#C5C6C7] mb-8 min-h-[80px]">Geared toward mid-market enterprises looking to modernize infrastructure and integrate predictive analytics.</p>
            <ul className="space-y-4 mb-8">
              {['Legacy System Migrations', 'Custom CRM/ERP Integration', 'Locally-Hosted ML Models', 'Continuous CI/CD Pipelines'].map((feature, idx) => (
                <li key={idx} className="flex items-center text-sm text-white">
                  <span className="text-[#66FCF1] mr-3">▹</span> {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-lg bg-[#66FCF1] text-[#07080d] font-bold hover:bg-white transition-all shadow-[0_0_15px_rgba(102,252,241,0.4)]">
              Build Your Pod
            </button>
          </motion.div>

          {/* Tier 3: The Autonomous Enterprise */}
          <motion.div variants={cardVariants} className="relative p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-[#66FCF1]/50 transition-colors">
            <h3 className="text-2xl font-display font-bold text-white mb-2">Autonomous Enterprise</h3>
            <p className="text-[#66FCF1] text-sm font-bold uppercase tracking-wider mb-6">Bespoke Architecture</p>
            <p className="text-[#C5C6C7] mb-8 min-h-[80px]">Bespoke engineering for deep multi-agent orchestration, custom LLM fine-tuning, and automated data pipelines.</p>
            <ul className="space-y-4 mb-8">
              {['Multi-Agent Swarm Logic', 'Proprietary RAG Pipelines', '100% Data Sovereignty', '24/7 SLA & Maintenance'].map((feature, idx) => (
                <li key={idx} className="flex items-center text-sm text-gray-300">
                  <span className="text-[#66FCF1] mr-3">▹</span> {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-lg border border-[#66FCF1] text-[#66FCF1] font-bold hover:bg-[#66FCF1] hover:text-[#07080d] transition-all">
              Request Architecture
            </button>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;