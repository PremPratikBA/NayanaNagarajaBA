/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Splash from './components/Splash';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Achievements from './components/Achievements';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Extra from './components/Extra';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="min-h-screen text-slate-50 selection:bg-sky-500/30 font-sans overflow-x-hidden relative">
      <AnimatePresence>
        {showSplash && <Splash onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {!showSplash && (
        <>
          <AnimatedBackground />
          <Navbar />
          <main>
            <Hero />
            <Experience />
            <Achievements />
            <Skills />
            <Education />
            <Extra />
          </main>
          <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-800/50 bg-slate-950/50 backdrop-blur-sm relative z-10">
            <p>© {new Date().getFullYear()} Nayana Kotrappa Nagarja. All rights reserved.</p>
          </footer>
        </>
      )}
    </div>
  );
}
