import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="relative w-full py-24 bg-transparent" id="about">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative p-8 md:p-16 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg overflow-hidden shadow-[0_0_40px_rgba(102,252,241,0.05)]"
        >
          {/* Subtle Background Glow inside the card */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#66FCF1]/10 rounded-full blur-[80px] -z-10" />

          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#66FCF1] to-[#4d127a]">Agentic</span> Advantage
          </h2>
          
          <div className="space-y-6 text-[#C5C6C7] text-lg leading-relaxed font-sans">
            <p>
              At Pulse Agents, we bridge the gap between high-end web platforms and advanced artificial intelligence to deliver ultra-scalable applications. We do not just build websites; we engineer autonomous, high-performance systems designed to scale globally.
            </p>
            <p>
              Standard web development agencies treat AI as an afterthought—often just slapping basic API wrappers onto static frontends. <strong className="text-white">We build AI-Native Software.</strong> Our core advantage lies in deploying stateful, multi-agent orchestrations that seamlessly integrate with premium MERN stack architectures.
            </p>
            <p>
              Our capabilities span from rapid prototyping for high-growth startups to deep enterprise workflow orchestration. Whether it is developing custom AI agents, building bespoke full-stack applications, or automating complex data pipelines, we compress development timelines and eliminate manual operational bottlenecks.
            </p>
            <p className="text-[#66FCF1] font-semibold text-xl pt-4">
              Stop throwing human hours at software problems. Upgrade to an autonomous architecture.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;