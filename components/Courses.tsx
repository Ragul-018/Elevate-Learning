import React from "react";
import { Section } from "./Section";
import { Card, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const courses = [
  {
    grade: "Foundation",
    title: "Class 6 - 10",
    subjects: ["Mathematics", "Science", "Logical Reasoning", "Olympiad Prep"],
    color: "bg-indigo-50",
    accent: "text-indigo-600",
  },
  {
    grade: "Senior Secondary",
    title: "Class 11 - 12",
    subjects: [
      "Physics",
      "Chemistry",
      "Mathematics/Biology",
      "Board Exam Focus",
    ],
    color: "bg-blue-50",
    accent: "text-blue-600",
  },
  {
    grade: "Competitive",
    title: "JEE / NEET Prep",
    subjects: [
      "Advanced Problem Solving",
      "Mock Test Series",
      "Rank Improvement",
      "Strategy Sessions",
    ],
    color: "bg-violet-50",
    accent: "text-violet-600",
  },
];

export const Courses: React.FC = () => {
  const handleLearnMore = () => {
    const target = document.getElementById("get-started");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.hash = "#get-started";
    }
  };

  return (
    <Section id="courses" className="bg-slate-50">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Structured Courses for Every Goal
          </h2>
          <p className="text-lg text-slate-600">
            Whether building a strong foundation or aiming for top ranks, we
            have a scientifically designed curriculum for you.
          </p>
        </div>
        <Button variant="outline" onClick={handleLearnMore}>View Full Curriculum</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {courses.map((course, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Card className="h-full flex flex-col hover:shadow-xl transition-shadow border-t-4 border-t-transparent hover:border-t-slate-900">
              <div className={`p-6 ${course.color} border-b border-slate-100`}>
                <span
                  className={`text-xs font-bold uppercase tracking-wider ${course.accent} mb-2 block`}
                >
                  {course.grade}
                </span>
                <h3 className="text-2xl font-bold text-slate-900">
                  {course.title}
                </h3>
              </div>
              <CardContent className="flex-1 pt-6 flex flex-col">
                <ul className="space-y-3 mb-8 flex-1">
                  {course.subjects.map((subject, idx) => (
                    <li key={idx} className="flex items-start text-slate-600">
                      <Check className="w-5 h-5 mr-3 text-green-500 shrink-0" />
                      <span className="text-sm">{subject}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full group"
                  variant="ghost"
                  onClick={handleLearnMore}
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
