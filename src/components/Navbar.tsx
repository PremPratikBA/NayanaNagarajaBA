import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Mail, Phone, Linkedin } from 'lucide-react';
import resumeData from '../data/resume.json';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Impact', href: '#impact' },
    { name: 'Arsenal', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Extra', href: '#extra' },
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tighter text-white">
            NKN<span className="text-sky-400">.</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6 text-sm font-medium text-slate-300">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  className="hover:text-white transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </div>
            <div className="h-4 w-px bg-slate-700" />
            <div className="flex items-center gap-4 text-slate-400">
              <a href={`mailto:${resumeData.basics.email}`} className="hover:text-sky-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href={`tel:${resumeData.basics.phone}`} className="hover:text-sky-400 transition-colors">
                <Phone className="w-5 h-5" />
              </a>
              <a href={`https://${resumeData.basics.links[0].url}`} target="_blank" rel="noreferrer" className="hover:text-sky-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-slate-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ opacity: mobileMenuOpen ? 1 : 0, pointerEvents: mobileMenuOpen ? 'auto' : 'none' }}
        className="fixed inset-0 z-30 bg-slate-950/95 backdrop-blur-xl pt-24 px-6 md:hidden flex flex-col"
      >
        <div className="flex flex-col gap-6 text-2xl font-medium text-slate-300">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.href)}
              className="text-left hover:text-white transition-colors"
            >
              {link.name}
            </button>
          ))}
        </div>
        <div className="mt-auto pb-12 flex gap-6 text-slate-400">
          <a href={`mailto:${resumeData.basics.email}`} className="hover:text-sky-400 transition-colors">
            <Mail className="w-6 h-6" />
          </a>
          <a href={`tel:${resumeData.basics.phone}`} className="hover:text-sky-400 transition-colors">
            <Phone className="w-6 h-6" />
          </a>
          <a href={`https://${resumeData.basics.links[0].url}`} target="_blank" rel="noreferrer" className="hover:text-sky-400 transition-colors">
            <Linkedin className="w-6 h-6" />
          </a>
        </div>
      </motion.div>
    </>
  );
}
