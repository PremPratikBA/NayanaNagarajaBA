import React from 'react';
import { motion } from 'motion/react';
import { Trophy, TrendingDown, Zap } from 'lucide-react';

export default function Achievements() {
  const impacts = [
    {
      metric: "90%+",
      label: "Defect-Free Deployments",
      description: "Spearheaded UAT coordination, regression testing, and defect tracking.",
      icon: <Trophy className="w-6 h-6 text-amber-400" />
    },
    {
      metric: "20%",
      label: "Reduction in Issues",
      description: "Decreased post-production issues through rigorous testing and alignment.",
      icon: <TrendingDown className="w-6 h-6 text-emerald-400" />
    },
    {
      metric: "50%",
      label: "Faster Onboarding",
      description: "Reduced document retrieval effort by implementing Confluence knowledge management.",
      icon: <Zap className="w-6 h-6 text-sky-400" />
    }
  ];

  return (
    <section id="impact" className="py-12 px-6 md:px-12 lg:px-24 relative z-10 bg-slate-950/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 flex items-center gap-4">
            <Trophy className="w-8 h-8 text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-orange-300 to-rose-300 drop-shadow-[0_2px_15px_rgba(253,186,116,0.3)]">
              Key Impact & Achievements
            </span>
          </h2>
          <div className="h-px w-full bg-gradient-to-r from-slate-700 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {impacts.map((impact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-md hover:bg-slate-800/50 hover:border-slate-700 transition-all group"
            >
              <div className="bg-slate-950/50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-slate-800 group-hover:scale-110 transition-transform shadow-lg shadow-black/50">
                {impact.icon}
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tighter">
                {impact.metric}
              </div>
              <h3 className="text-lg font-semibold text-slate-200 mb-3">
                {impact.label}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {impact.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
