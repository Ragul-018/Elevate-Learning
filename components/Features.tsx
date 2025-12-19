import React from 'react';
import { Section } from './Section';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Users, LineChart, Clock, Award, BookOpen, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Users,
    title: "Expert Faculty",
    description: "Learn from IIT/AIIMS alumni and subject matter experts with 10+ years of proven teaching experience."
  },
  {
    icon: BrainCircuit,
    title: "Small Batch Sizes",
    description: "We maintain a strict 20:1 student-teacher ratio to ensure personalized attention and doubt resolution."
  },
  {
    icon: LineChart,
    title: "Weekly Assessments",
    description: "Detailed performance analytics and feedback loops every week to track progress and identify gaps."
  },
  {
    icon: Clock,
    title: "24/7 Doubt Support",
    description: "Never get stuck. Access our dedicated mentorship app for round-the-clock query resolution."
  },
  {
    icon: BookOpen,
    title: "Comprehensive Material",
    description: "Proprietary study modules curated to cover board exams and competitive entrance requirements."
  },
  {
    icon: Award,
    title: "Personal Mentorship",
    description: "One-on-one guidance sessions to build study plans, manage stress, and optimize performance."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export const Features: React.FC = () => {
  return (
    <Section id="features" className="bg-white">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Top Students Choose Us</h2>
        <p className="text-lg text-slate-600">We don't just teach subjects; we engineer learning environments optimized for success.</p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {features.map((feature, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card className="h-full hover:border-blue-200 transition-colors group">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-900 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <feature.icon size={24} />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};