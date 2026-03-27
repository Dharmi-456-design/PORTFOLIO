import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

// Premium expo-out easing
const ease = [0.22, 1, 0.36, 1];

// Word-by-word stagger for the heading
const headingContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const word = {
  hidden:  { opacity: 0, y: 50, skewY: 3 },
  visible: { opacity: 1, y: 0, skewY: 0, transition: { duration: 0.8, ease } },
};

const Hero = () => (
  <section id="home" className="h-screen overflow-hidden flex items-center justify-center relative bg-background">

    <div className="container z-10 px-6 text-center md:text-left mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* ── LEFT: Text ── */}
        <div>
          {/* Heading — word stagger */}
          <motion.h1
            variants={headingContainer}
            initial="hidden"
            animate="visible"
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <motion.span variants={word} className="inline-block mr-3">Hi,</motion.span>
            <motion.span variants={word} className="inline-block mr-3">I'm</motion.span>
            <motion.span variants={word} className="inline-block text-secondary">Dharmi Patel</motion.span>
            <br />
            <motion.span variants={word} className="inline-block mt-2 font-light text-4xl md:text-5xl opacity-90">
              Full-Stack Developer
            </motion.span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease }}
            className="text-xl md:text-2xl mb-8 text-text-secondary"
          >
            Building scalable and user-friendly applications with modern technologies
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1, ease }}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <a href="#projects" className="btn magnetic-hover text-center">View Projects</a>
            <a href="#about"    className="btn magnetic-hover text-center">About Me</a>
          </motion.div>
        </div>

        {/* ── RIGHT: Code panel with anti-gravity float ── */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0, y: [0, -20, 0], rotate: [3, 4, 2, 3] }}
          transition={{
            opacity: { duration: 0.8, delay: 0.7, ease },
            x:       { duration: 0.8, delay: 0.7, ease },
            y:       { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
            rotate:  { duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
          }}
          className="hidden md:block"
        >
          <div className="relative group">
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.28, 0.15] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-gradient-to-r from-primary to-transparent blur-3xl"
            />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-gradient-to-l from-secondary to-transparent opacity-20 blur-3xl" />

            <div className="backdrop-blur-sm bg-[rgba(0,0,0,0.35)] border border-white/10 p-8 rounded-2xl shadow-[0_0_30px_rgba(138,43,226,0.12)] group-hover:shadow-[0_0_50px_rgba(0,255,255,0.2)] transition-shadow duration-500">
              <pre className="text-sm md:text-base overflow-hidden text-left">
                <code className="text-text">
                  <span className="text-secondary">const</span> <span className="text-accent">developer</span> = {'{\n'}
                  {'  '}<span className="text-green-400">skills</span>: [<span className="text-orange-300">'React'</span>, <span className="text-orange-300">'Node'</span>, <span className="text-orange-300">'UI/UX'</span>],{'\n'}
                  {'  '}<span className="text-green-400">passion</span>: <span className="text-orange-300">'Creating amazing web experiences'</span>,{'\n'}
                  {'  '}<span className="text-green-400">available</span>: <span className="text-blue-400">true</span>{'\n'}
                  {'}'}
                </code>
              </pre>
            </div>
          </div>
        </motion.div>

      </div>
    </div>

    {/* Scroll indicator */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 8, 0] }}
      transition={{
        opacity: { delay: 1.8, duration: 0.8 },
        y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 2 },
      }}
      className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 cursor-pointer"
      onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
    >
      <button className="magnetic-hover p-2">
        <ArrowDown className="text-secondary w-8 h-8" />
      </button>
    </motion.div>
  </section>
);

export default Hero;
