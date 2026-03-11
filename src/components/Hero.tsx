import React from 'react';
import { motion } from 'motion/react';
import { Download, ChevronDown } from 'lucide-react';
import resumeData from '../data/resume.json';

export default function Hero() {
  const handleScroll = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownload = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(resumeData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "Nayana_Resume.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <section className="pt-32 pb-12 flex flex-col justify-center relative z-10 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs md:text-sm mb-6 font-medium tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for new opportunities
          </div>
          <h2 className="text-sky-400 font-mono text-sm md:text-base mb-4 tracking-wider uppercase">
            {resumeData.basics.location}
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6 leading-tight">
            {resumeData.basics.name.split(' ').map((word, i) => (
              <span key={i} className="block">{word}</span>
            ))}
          </h1>
          <h3 className="text-2xl md:text-3xl lg:text-4xl text-slate-300 font-light mb-8">
            {resumeData.basics.title}
          </h3>
          <p className="text-slate-400 max-w-2xl text-lg leading-relaxed mb-12">
            {resumeData.basics.summary}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleScroll}
              className="px-8 py-4 bg-white text-slate-950 rounded-full font-medium hover:bg-sky-50 transition-colors flex items-center justify-center gap-2 group"
            >
              View Experience
              <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
            <button
              onClick={handleDownload}
              className="px-8 py-4 bg-slate-800/50 backdrop-blur-sm text-white border border-slate-700 rounded-full font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download Resume Data
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hidden md:block absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 animate-bounce"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
