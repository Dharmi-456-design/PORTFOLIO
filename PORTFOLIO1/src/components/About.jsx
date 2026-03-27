import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, Hash, Rocket } from 'lucide-react';
import { fadeLeft, fadeRight, lineReveal, staggerContainer, staggerItem, viewport } from '../animations';

const About = () => {
  return (
    <section id="about" className="relative overflow-hidden py-20 text-text">
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-6">
        <h2 className="section-title">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex">
            {'About Me'.split('').map((char, index) => (
              <span key={index}>{char === ' ' ? '\u00A0' : char}</span>
            ))}
          </motion.span>
        </h2>
        <motion.div
          variants={lineReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="w-24 h-1 bg-secondary mb-16 origin-left"
        ></motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center lg:mt-12">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="order-2 md:order-1 flex justify-center"
          >
            <motion.div 
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative mx-auto w-64 h-64 md:w-80 md:h-80"
            >
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-secondary p-2">
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img 
                    src="https://avatars.githubusercontent.com/u/226024353?v=4" 
                    alt="Developer" 
                    className="w-full h-full object-cover" 
                    style={{ objectPosition: 'center top' }}
                  />
                </div>
              </div>
              <div className="absolute top-0 left-0 w-full h-full rounded-full border-4 border-primary border-dashed animate-spin-slow opacity-70"></div>
              
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-primary w-12 h-12 rounded-full flex items-center justify-center shadow-lg shadow-primary/30">
                <User className="text-white w-6 h-6" />
              </div>
              <div className="absolute top-1/2 -right-5 transform -translate-y-1/2 bg-secondary w-12 h-12 rounded-full flex items-center justify-center shadow-lg shadow-secondary/30">
                <Code className="text-background w-6 h-6" />
              </div>
              <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 bg-accent w-12 h-12 rounded-full flex items-center justify-center shadow-lg shadow-accent/30">
                <Hash className="text-white w-6 h-6" />
              </div>
              <div className="absolute top-1/2 -left-5 transform -translate-y-1/2 bg-green-500 w-12 h-12 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
                <Rocket className="text-white w-6 h-6 animate-pulse" />
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="order-1 md:order-2"
          >
            <p className="text-lg mb-6 leading-relaxed text-text">
              I'm a passionate Full-Stack Developer with a strong foundation in both frontend and backend technologies. My journey in web development started with a curiosity about how things work on the internet, and it has evolved into a professional pursuit of creating elegant, efficient, and user-friendly applications.
            </p>
            <p className="text-lg mb-6 leading-relaxed text-text">
              My technical interests include:
            </p>
            <ul className="list-disc list-inside mb-6 space-y-2 text-lg text-text">
              <li className="pl-2">Building scalable web applications</li>
              <li className="pl-2">Creating intuitive user interfaces</li>
              <li className="pl-2">Optimizing application performance</li>
              <li className="pl-2">Learning new technologies and frameworks</li>
            </ul>
            <p className="text-lg mb-8 leading-relaxed text-text">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through technical blog posts.
            </p>
            <a 
              href="c:\Users\Dharmi\Downloads\DHARMI RESUME.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <button className="btn magnetic-hover">Download Resume</button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
