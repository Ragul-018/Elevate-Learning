import React from 'react';
import { Section } from './Section';
import { Card, CardContent } from './ui/Card';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Arjun Mehta",
    role: "Student, Class 12",
    content: "The conceptual clarity I got here was unmatched. The faculty doesn't just teach you how to solve a problem, but how to think about it. Scored 98% in Boards.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    role: "Parent",
    content: "We saw a visible difference in our daughter's confidence within two months. The weekly reports kept us in the loop, and the mentorship was truly personal.",
    rating: 5
  },
  {
    name: "Rohan Das",
    role: "JEE Aspirant",
    content: "The test series is brutal but effective. It prepared me for the actual exam pressure. I owe my rank to the rigorous practice sessions here.",
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  return (
    <Section id="testimonials" className="bg-slate-50">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Stories of Success</h2>
        <p className="text-lg text-slate-600">Don't just take our word for it. Hear from the families we've impacted.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Card className="h-full bg-white border-none shadow-md">
              <CardContent className="pt-8">
                <Quote className="w-10 h-10 text-blue-100 mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 italic mb-6 leading-relaxed">"{t.content}"</p>
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};