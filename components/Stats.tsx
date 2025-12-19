import React, { useEffect, useRef } from 'react';
import { Section } from './Section';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

const AnimatedCounter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 5000 });
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toLocaleString() + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref} className="text-4xl md:text-5xl font-bold text-slate-900" />;
};

const stats = [
  { label: "Years Experience", value: 10, suffix: "+" },
  { label: "Students Trained", value: 1000, suffix: "+" },
  { label: "Success Rate", value: 95, suffix: "%" },
];

export const Stats: React.FC = () => {
  return (
    <Section className="py-12 md:py-16 border-y border-slate-100 bg-slate-50/50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center justify-center p-4">
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            <span className="mt-2 text-sm font-medium text-slate-500 uppercase tracking-wide">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
};