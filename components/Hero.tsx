import React from "react";
import { Button } from "./ui/Button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  PlayCircle,
  CheckCircle2,
  Clock,
  TrendingUp,
  Users,
} from "lucide-react";
import { Badge } from "./ui/Badge";

export const Hero: React.FC = () => {
  const scrollToForm = () => {
    const target = document.getElementById("get-started");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px] opacity-60" />
        <div className="absolute top-20 right-1/4 w-[400px] h-[400px] bg-indigo-100/50 rounded-full blur-[80px] opacity-60" />
      </div>

      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge className="mb-6 px-3 py-1 text-sm bg-white/50 backdrop-blur-sm border-slate-200 text-slate-600 shadow-sm">
            New Batch Starting Soon • 2025 Admissions
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 max-w-4xl mb-6"
        >
          Building Academic Excellence Through{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Smart Learning
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed"
        >
          Data-driven coaching that focuses on conceptual clarity and
          personalized mentorship. Join the academy that consistently delivers
          top-tier results.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Button size="lg" className="group" onClick={scrollToForm}>
            Book Free Consultation
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="group"
            onClick={() => {
              const target = document.getElementById("courses");
              if (target) target.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <PlayCircle className="mr-2 w-4 h-4 text-slate-500" />
            View Courses
          </Button>
        </motion.div>

        {/* Abstract dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
          className="mt-16 md:mt-24 relative w-full max-w-5xl"
        >
          <div className="relative rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
            <div className="relative p-6 md:p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">Dashboard Preview</p>
                  <p className="text-2xl font-semibold text-slate-900">
                    Student Performance
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-blue-100 text-sm text-slate-700 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Live cohort
                  </div>
                  <div className="px-3 py-1 rounded-full bg-slate-900 text-white text-sm shadow-sm">
                    2025 Batch
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="rounded-xl bg-white/80 border border-slate-100 shadow-sm p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">Avg Score</p>
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                  </div>
                  <p className="text-3xl font-semibold text-slate-900 mt-2">
                    89%
                  </p>
                  <div className="mt-3 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full w-[78%] bg-gradient-to-r from-blue-500 to-indigo-500" />
                  </div>
                  <p className="mt-2 text-xs text-emerald-600">
                    +12% vs last month
                  </p>
                </div>

                <div className="rounded-xl bg-white/80 border border-slate-100 shadow-sm p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">Attendance</p>
                    <Clock className="w-4 h-4 text-blue-500" />
                  </div>
                  <p className="text-3xl font-semibold text-slate-900 mt-2">
                    96%
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>On-time</span>
                      <span>142</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full w-[92%] bg-gradient-to-r from-emerald-400 to-emerald-600" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Cohort average 90%
                  </p>
                </div>

                <div className="rounded-xl bg-white/80 border border-slate-100 shadow-sm p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">Mentor Hours</p>
                    <Users className="w-4 h-4 text-indigo-500" />
                  </div>
                  <p className="text-3xl font-semibold text-slate-900 mt-2">
                    38h
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="h-2 w-2 rounded-full bg-indigo-500" />
                      1:1 sessions
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full w-[64%] bg-gradient-to-r from-indigo-400 to-blue-600" />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Group coaching
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full w-[86%] bg-gradient-to-r from-emerald-400 to-emerald-600" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    +6h booked this week
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2 rounded-xl bg-white/80 border border-slate-100 shadow-sm p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">Weekly Mastery</p>
                      <p className="text-lg font-semibold text-slate-900">
                        Concept retention
                      </p>
                    </div>
                    <div className="text-sm text-emerald-600 font-medium">
                      +8% growth
                    </div>
                  </div>
                  <div className="mt-5 h-36 grid grid-cols-12 items-end gap-2">
                    {[
                      { height: "45%", color: "from-blue-400 to-blue-500" },
                      { height: "62%", color: "from-blue-500 to-indigo-500" },
                      { height: "55%", color: "from-blue-400 to-indigo-500" },
                      { height: "70%", color: "from-indigo-500 to-indigo-600" },
                      { height: "58%", color: "from-blue-400 to-indigo-500" },
                      {
                        height: "82%",
                        color: "from-emerald-400 to-emerald-600",
                      },
                      { height: "65%", color: "from-blue-500 to-indigo-500" },
                      { height: "74%", color: "from-indigo-500 to-indigo-600" },
                      { height: "68%", color: "from-blue-500 to-indigo-500" },
                      {
                        height: "90%",
                        color: "from-emerald-400 to-emerald-600",
                      },
                      { height: "72%", color: "from-indigo-500 to-indigo-600" },
                      { height: "78%", color: "from-blue-500 to-indigo-500" },
                    ].map((bar, idx) => (
                      <div key={idx} className="relative flex items-end h-full">
                        <div
                          className={`w-full rounded-full bg-gradient-to-t ${bar.color}`}
                          style={{ height: bar.height, minWidth: "8px" }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-between text-xs text-slate-500">
                    <span>Jan</span>
                    <span>Apr</span>
                    <span>Jul</span>
                    <span>Oct</span>
                  </div>
                </div>

                <div className="rounded-xl bg-white/80 border border-slate-100 shadow-sm p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">All-India Rankings</p>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="space-y-3">
                    {[
                      { name: "Aarav Sharma", rank: 12, city: "Delhi" },
                      { name: "Isha Nair", rank: 24, city: "Mumbai" },
                      { name: "Rohan Gupta", rank: 31, city: "Bengaluru" },
                      { name: "Meera Iyer", rank: 45, city: "Chennai" },
                      { name: "Kabir Singh", rank: 58, city: "Hyderabad" },
                    ].map((student) => (
                      <div
                        key={student.name}
                        className="p-3 rounded-lg bg-white border border-slate-100 shadow-sm flex items-center justify-between"
                      >
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            {student.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {student.city}
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-emerald-600">
                          #{student.rank}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
