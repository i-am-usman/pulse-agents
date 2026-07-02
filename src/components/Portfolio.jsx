import { motion } from 'framer-motion';

const portfolioItems = [
  {
    title: "Autonomous Product Manager",
    category: "MERN + Agentic Swarm",
    description: "A multi-agent swarm that ingests raw product ideas to autonomously generate full PRDs, Jira-compatible tickets, and scaffold the initial MERN repository architecture.",
    tags: ["React", "Node.js", "LLM Orchestration"]
  },
  {
    title: "Cognitive Data Pipeline",
    category: "Enterprise Dashboard",
    description: "A secure dashboard that ingests unstructured enterprise data (PDFs, spreadsheets), extracts key operational metrics via AI, and displays them on a real-time React interface.",
    tags: ["FastAPI", "Python", "Data Synthesis"]
  },
  {
    title: "AI-Driven DevOps",
    category: "Self-Healing Infrastructure",
    description: "An internal CI/CD tool that monitors MERN applications, intercepts runtime errors, creates git branches, writes patch code, and submits PRs for human approval.",
    tags: ["Docker", "GitHub Actions", "Automated QA"]
  }
];

const Portfolio = () => {
  return (
    <section className="relative w-full py-24 bg-transparent" id="portfolio">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Alpha <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#66FCF1] to-[#4d127a]">Blueprints</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#C5C6C7] max-w-2xl mx-auto text-lg"
          >
            Proprietary architecture showcasing our capacity for high-velocity MERN development and deep multi-agent orchestration.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden hover:border-[#66FCF1]/50 transition-all cursor-pointer"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#66FCF1]/0 to-[#66FCF1]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <p className="text-[#66FCF1] text-xs font-bold uppercase tracking-widest mb-3">
                {item.category}
              </p>
              <h3 className="text-2xl font-display font-bold text-white mb-4">
                {item.title}
              </h3>
              <p className="text-[#C5C6C7] text-sm mb-8 leading-relaxed">
                {item.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {item.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs px-3 py-1 rounded-full border border-white/20 text-gray-300 group-hover:border-[#66FCF1]/30 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;