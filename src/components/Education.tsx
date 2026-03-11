import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import resumeData from '../data/resume.json';

export default function Education() {
  return (
    <section id="education" className="py-12 px-6 md:px-12 lg:px-24 relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 flex items-center gap-4">
            <GraduationCap className="w-8 h-8 text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 drop-shadow-[0_2px_15px_rgba(94,234,212,0.3)]">
              Education
            </span>
          </h2>
          <div className="h-px w-full bg-gradient-to-r from-slate-700 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resumeData.education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-md hover:bg-slate-800/50 transition-colors"
            >
              <div className="text-emerald-400 font-mono text-sm mb-2">{edu.dates}</div>
              <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
              <div className="text-slate-400">{edu.institution}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
