import React from 'react';
import { Section } from './Section';
import { motion } from 'framer-motion';

const steps = [
  {
    number: "01",
    title: "Enroll & Onboard",
    description: "Book a consultation, get your skills assessed, and receive a customized learning path."
  },
  {
    number: "02",
    title: "Learn with Experts",
    description: "Attend interactive classes led by top faculty focusing on concept mastery."
  },
  {
    number: "03",
    title: "Practice & Assess",
    description: "Solve curated problems and take weekly tests to benchmark your performance."
  },
  {
    number: "04",
    title: "Achieve Results",
    description: "Refine your strategy with mentors and ace your exams with confidence."
  }
];

export const Process: React.FC = () => {
  return (
    <Section id="process" className="bg-white">
        <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600">A simplified, proven path to academic success.</p>
        </div>

        <div className="relative">
             {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-slate-100 -z-10" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.5 }}
                        className="relative flex flex-col items-center text-center md:items-start md:text-left"
                    >
                        <div className="w-24 h-24 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-2xl font-bold text-slate-900 mb-6 z-10">
                            {step.number}
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </Section>
  );
};