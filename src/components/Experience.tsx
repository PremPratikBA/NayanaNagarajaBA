import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Briefcase } from 'lucide-react';
import resumeData from '../data/resume.json';

export default function Experience() {
  // Both expanded by default
  const [expandedIndices, setExpandedIndices] = useState<number[]>(
    resumeData.experience.map((_, i) => i)
  );

  const toggleExpand = (index: number) => {
    setExpandedIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const highlightNumbers = (text: string) => {
    // Match percentages like 90%+, 20%, 50%
    const regex = /(\d+%\+?)/g;
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="text-sky-400 font-bold bg-sky-400/10 px-1.5 py-0.5 rounded-md">{part}</span>
      ) : (
        part
      )
    );
  };

  return (
    <section id="experience" className="py-12 px-6 md:px-12 lg:px-24 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 flex items-center gap-4">
            <Briefcase className="w-8 h-8 text-sky-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-300 via-indigo-300 to-purple-300 drop-shadow-[0_2px_15px_rgba(165,180,252,0.3)]">
              Professional Experience
            </span>
          </h2>
          <div className="h-px w-full bg-gradient-to-r from-slate-700 to-transparent" />
        </motion.div>

        <div className="relative border-l-2 border-slate-700/50 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12">
          {resumeData.experience.map((exp, index) => {
            const isExpanded = expandedIndices.includes(index);
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[41px] md:-left-[57px] top-8 w-4 h-4 rounded-full bg-sky-500 border-4 border-slate-950 shadow-[0_0_10px_rgba(56,189,248,0.5)]" />

                <div
                  className={`p-6 md:p-8 rounded-2xl border transition-all duration-300 cursor-pointer backdrop-blur-md ${
                    isExpanded
                      ? 'bg-slate-800/80 border-sky-500/50 shadow-[0_0_30px_rgba(56,189,248,0.1)]'
                      : 'bg-slate-900/50 border-slate-800 hover:bg-slate-800/50 hover:border-slate-700'
                  }`}
                  onClick={() => toggleExpand(index)}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-sky-400 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="text-slate-400 font-medium mt-1 flex flex-wrap items-center gap-2">
                        <span className="text-sky-300">{exp.company}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>
                      {exp.project && (
                        <div className="text-sm text-indigo-300 mt-2 italic">
                          Project: {exp.project}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-4">
                      <span className="text-sm font-mono text-slate-500 bg-slate-950/50 px-3 py-1 rounded-full">
                        {exp.dates}
                      </span>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                      </motion.div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 mt-6 border-t border-slate-700/50">
                          <ul className="space-y-3">
                            {exp.bullets.map((bullet, i) => (
                              <li key={i} className="flex items-start gap-3 text-slate-300 leading-relaxed">
                                <span className="text-sky-400 mt-1.5 text-xs">✦</span>
                                <span>{highlightNumbers(bullet)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
