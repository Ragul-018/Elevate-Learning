import React from "react";
import { Button } from "./ui/Button";
import { motion } from "framer-motion";

export const CTA: React.FC = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Placeholder submission handler; wire to backend or CRM as needed.
    console.info("Send request submitted");
  };

  return (
    <section
      id="get-started"
      className="py-24 bg-slate-900 text-white relative overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Admissions Open for 2025 Batch
          </h2>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            Limited seats available. Secure your spot today and take the first
            step towards academic excellence.
          </p>
          <form
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 text-left"
          >
            <div className="space-y-2">
              <label className="text-sm text-slate-300" htmlFor="name">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-3 text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                placeholder="Enter your full name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300" htmlFor="phone">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-3 text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                placeholder="Include country code"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-3 text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                placeholder="name@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300" htmlFor="interest">
                Course Interest
              </label>
              <select
                id="interest"
                name="interest"
                className="w-full rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-3 text-white focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select a track
                </option>
                <option value="foundation">Class 6 - 10 Foundation</option>
                <option value="senior-secondary">Class 11 - 12</option>
                <option value="jee-neet">JEE / NEET Prep</option>
              </select>
            </div>
            <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 justify-center mt-2">
              <Button
                type="submit"
                size="lg"
                className="bg-white text-slate-900 hover:bg-slate-100 border-none text-base px-8 h-14"
              >
                Send Request
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-slate-700 text-white hover:bg-slate-800 hover:text-white text-base px-8 h-14"
              >
                Download Brochure
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
