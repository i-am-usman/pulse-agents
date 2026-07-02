import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "How do you ensure our corporate data remains secure?",
    answer: "We prioritize 100% data sovereignty. Instead of passing your sensitive data to public APIs, we deploy containerized, locally-hosted LLMs and secure Retrieval-Augmented Generation (RAG) pipelines within your own cloud infrastructure. Your data never trains public models."
  },
  {
    question: "Do you just build API wrappers around OpenAI?",
    answer: "No. Standard agencies build thin wrappers; we build AI-Native architecture. We orchestrate stateful, multi-agent workflows using a mix of fine-tuned open-source models (like RoBERTa or Llama) and custom Python microservices to handle complex, self-correcting business logic."
  },
  {
    question: "What is the typical timeline for an integration?",
    answer: "Because we deploy AI agents internally to handle our own boilerplate generation and CI/CD testing, our velocity is 30-40% faster than traditional agencies. MVP Launchpad projects take weeks, while deep enterprise Accelerator integrations take 1-3 months depending on legacy tech debt."
  },
  {
    question: "Who owns the Intellectual Property (IP) once the project is finished?",
    answer: "You do. We build bespoke systems designed to be owned and operated by your enterprise. Upon final deployment and project sign-off, full ownership of the codebase, custom fine-tuned models, and workflow IP is transferred directly to you."
  }
];

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative w-full py-24 bg-transparent" id="faq">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#66FCF1] to-[#4d127a]">F.A.Q.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#C5C6C7] text-lg"
          >
            Addressing security, architecture, and deployment velocity.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`border rounded-xl backdrop-blur-md transition-colors ${
                activeIndex === index ? 'border-[#66FCF1]/50 bg-[#66FCF1]/5' : 'border-white/10 bg-white/5'
              }`}
            >
              <button 
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none"
              >
                <span className={`font-display font-bold text-lg ${activeIndex === index ? 'text-[#66FCF1]' : 'text-white'}`}>
                  {faq.question}
                </span>
                <span className={`ml-4 text-2xl transition-transform duration-300 ${activeIndex === index ? 'rotate-45 text-[#66FCF1]' : 'text-gray-400'}`}>
                  +
                </span>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-[#C5C6C7] leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;