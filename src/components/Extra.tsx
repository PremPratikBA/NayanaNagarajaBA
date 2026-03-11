import React from 'react';
import { motion } from 'motion/react';
import { Shield, Heart } from 'lucide-react';
import resumeData from '../data/resume.json';

export default function Extra() {
  return (
    <section id="extra" className="py-12 px-6 md:px-12 lg:px-24 relative z-10 bg-slate-950/30">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {resumeData.extra.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
            >
              <h2 className="text-2xl md:text-3xl font-extrabold mb-6 flex items-center gap-3">
                {section.section.includes('Risk') ? (
                  <Shield className="w-6 h-6 text-rose-400 drop-shadow-[0_0_10px_rgba(251,113,133,0.5)]" />
                ) : (
                  <Heart className="w-6 h-6 text-rose-400 drop-shadow-[0_0_10px_rgba(251,113,133,0.5)]" />
                )}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-300 via-pink-300 to-fuchsia-300 drop-shadow-[0_2px_15px_rgba(244,114,182,0.3)]">
                  {section.section}
                </span>
              </h2>
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur-sm">
                {section.title && (
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-white">{section.title}</h3>
                    {section.dates && (
                      <span className="text-sm font-mono text-slate-500">{section.dates}</span>
                    )}
                  </div>
                )}
                <ul className="space-y-3">
                  {section.bullets.map((bullet, i) => {
                    const [boldPart, ...rest] = bullet.split(': ');
                    return (
                      <li key={i} className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
                        <span className="text-rose-400 mt-1 text-xs">✦</span>
                        <span>
                          {rest.length > 0 ? (
                            <>
                              <strong className="text-white font-medium">{boldPart}: </strong>
                              {rest.join(': ')}
                            </>
                          ) : (
                            bullet
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
