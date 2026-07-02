import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const pipelineSteps = [
  { id: 1, agent: "Data Ingestion Agent", action: "Streaming multi-channel social feeds...", status: "active" },
  { id: 2, agent: "NLP Sentiment Router", action: "Parsing tokens & tokenizing embeddings via transformer...", status: "pending" },
  { id: 3, agent: "Predictive Analytics Engine", action: "Running XGBoost forecasting matrices...", status: "pending" },
  { id: 4, agent: "Agentic Execution Guard", action: "Compiling JSON responses and triggering webhooks...", status: "pending" }
];

const AsmaEngine = () => {
  const [steps, setSteps] = useState(pipelineSteps);
  const [activeIndex, setActiveIndex] = useState(0);

  // Simulate active agent switching loops
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % pipelineSteps.length;
        return next;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="alpha" className="py-24 border-t border-[#1F2833] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Hand: High-Value Copy */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-xs font-semibold tracking-widest text-[#66FCF1] uppercase mb-2">
            Alpha Showcase
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            The ASMA Engine
          </h2>
          <p className="text-[#C5C6C7] text-lg mb-6 leading-relaxed">
            Our proprietary Agentic Social Media Automation (ASMA) architecture showcases how we orchestrate complex, production-grade AI pipelines. 
          </p>
          <p className="text-[#C5C6C7] mb-8 leading-relaxed">
            By combining transformer models for NLP, real-time fraud detection analytics, and secure FastAPI hooks, we turn siloed software operations into autonomous, self-correcting workflows.
          </p>
          <div className="flex gap-4">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">99.2%</span>
              <span className="text-sm text-[#C5C6C7]">API Uptime Guard</span>
            </div>
            <div className="border-l border-[#1F2833] mx-4" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-[#66FCF1]">&lt;250ms</span>
              <span className="text-sm text-[#C5C6C7]">Pipeline Latency</span>
            </div>
          </div>
        </motion.div>

        {/* Right Hand: Framer Motion Interactive Multi-Agent Pipeline Simulator */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#1F2833]/40 border border-[#1F2833] rounded-xl p-6 font-mono text-sm relative shadow-2xl backdrop-blur-md"
        >
          {/* Mac-style Window Controls */}
          <div className="flex space-x-2 mb-6 border-b border-[#1F2833] pb-4">
            <div className="w-3 h-3 bg-red-500/60 rounded-full" />
            <div className="w-3 h-3 bg-yellow-500/60 rounded-full" />
            <div className="w-3 h-3 bg-green-500/60 rounded-full" />
            <span className="text-xs text-[#C5C6C7]/60 ml-4">asma_orchestrator_core.py</span>
          </div>

          {/* Core Pipeline Loop */}
          <div className="space-y-4">
            {steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx < activeIndex;

              return (
                <motion.div
                  key={step.id}
                  layout
                  className={`p-4 rounded-lg border transition-colors duration-300 ${
                    isActive 
                      ? "bg-[#66FCF1]/10 border-[#66FCF1]" 
                      : "bg-[#0B0C10]/60 border-[#1F2833]"
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className={`font-bold ${isActive ? "text-[#66FCF1]" : "text-white"}`}>
                      ● {step.agent}
                    </span>
                    <span className={`text-xs uppercase px-2 py-0.5 rounded font-sans tracking-wider ${
                      isActive 
                        ? "bg-[#66FCF1] text-[#0B0C10] animate-pulse" 
                        : isPassed 
                        ? "bg-green-500/20 text-green-400" 
                        : "bg-gray-800 text-gray-500"
                    }`}>
                      {isActive ? "Executing" : isPassed ? "Success" : "Idle"}
                    </span>
                  </div>
                  <p className="text-[#C5C6C7] text-xs pl-4 mt-1">{step.action}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AsmaEngine;