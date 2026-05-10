import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import './FAQ.css';

const faqData = [
  { q: "WHO CAN PARTICIPATE?", a: "Anyone with a passion for building the future. Whether you are a student, professional, or hobbyist, if you can code, design, or innovate, you belong here." },
  { q: "IS IT COMPLETELY FREE?", a: "Yes, participation is 100% free. We provide the platform, the mentorship, and the infrastructure. You bring the ideas." },
  { q: "DO I NEED TO HAVE A TEAM?", a: "You can participate solo or form a team of up to 4 members. If you don't have a team, we have matchmaking sessions before the event." },
  { q: "WHAT IS THE JUDGING CRITERIA?", a: "Projects are evaluated on Innovation, Technical Complexity, Real-world Impact, and UI/UX Design. The more disruptive, the better." }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section container" id="faq">
      <motion.div 
        className="section-label text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        style={{ textAlign: 'center', width: '100%' }}
      >
        FREQUENTLY ASKED QUESTIONS
      </motion.div>

      <div className="faq-list">
        {faqData.map((item, index) => (
          <motion.div 
            className={`faq-item ${openIndex === index ? 'active' : ''}`}
            key={index}
            onClick={() => toggleFAQ(index)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="faq-question">
              <h4>{item.q}</h4>
              <Plus size={24} className="faq-icon" />
            </div>
            
            <AnimatePresence>
              {openIndex === index && (
                <motion.div 
                  className="faq-answer"
                  initial={{ height: 0, opacity: 0, marginTop: 0 }}
                  animate={{ height: 'auto', opacity: 1, marginTop: 20 }}
                  exit={{ height: 0, opacity: 0, marginTop: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p>{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
