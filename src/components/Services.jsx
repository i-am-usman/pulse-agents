import { motion } from 'framer-motion';

const servicesData = [
  {
    title: "The Launchpad",
    subtitle: "MVP Engine",
    description: "Tailored for seed-stage startups requiring venture-ready MERN stack applications launched to market in weeks rather than months.",
    delay: 0.1
  },
  {
    title: "The Accelerator",
    subtitle: "Custom Scale",
    description: "Geared toward mid-market enterprises looking to modernize infrastructure, perform legacy system migrations, or build out predictive analytics dashboards.",
    delay: 0.3
  },
  {
    title: "The Autonomous Enterprise",
    subtitle: "Bespoke AI",
    description: "Bespoke engineering for enterprises requiring deep multi-agent orchestration, custom LLM fine-tuning, and entirely automated operational data pipelines.",
    delay: 0.5
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24  relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Operational Tiers
          </h2>
          <p className="text-[#C5C6C7] max-w-2xl mx-auto text-lg">
            From rapid prototyping to deep multi-agent orchestration, we scale alongside your enterprise.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: service.delay }}
              whileHover={{ y: -10, borderColor: "#66FCF1", boxShadow: "0px 10px 30px rgba(102, 252, 241, 0.1)" }}
              className="bg-[#1F2833]/50 backdrop-blur-sm border border-[#1F2833] rounded-xl p-8 flex flex-col transition-all duration-300 relative overflow-hidden group"
            >
              {/* Subtle hover gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#66FCF1]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h3 className="text-xl text-[#66FCF1] font-semibold tracking-wider uppercase mb-2 text-sm">
                {service.subtitle}
              </h3>
              <h4 className="text-2xl text-white font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {service.title}
              </h4>
              <p className="text-[#C5C6C7] leading-relaxed flex-grow">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;