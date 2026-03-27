import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, lineReveal, viewport } from '../animations';

const skills = [
  { name: 'HTML/CSS', icon: 'HTML', color: '#e34c26' },
  { name: 'JavaScript', icon: 'JS', color: '#f0db4f' },
  { name: 'React', icon: '⚛', color: '#61dafb' },
   { name: 'Node.js', icon: 'Node', color: '#68a063' },
  { name: 'Express', icon: 'Ex', color: '#828282' },
  { name: 'MongoDB', icon: 'DB', color: '#4DB33D' },
  { name: 'SQL', icon: 'SQL', color: '#F29111' },
  { name: 'Redis', icon: 'Redis', color: '#F29111' },
  { name: 'Git', icon: 'Git', color: '#F05032' },
  { name: 'Figma', icon: 'Fig', color: '#F24E1E' },
  { name: 'Postman', icon: 'P', color: '#FF9900' },
  { name: 'c/c++', icon: 'DSA', color: '#FF9900' },
];

const Skills = () => {
  return (
    <section id="skills" className="relative overflow-hidden py-20 text-text">
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-6">
        <h2 className="section-title">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex">
            {'Technical Skills'.split('').map((char, index) => (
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-8 text-secondary">Technologies</h3>
            <motion.div
              className="grid grid-cols-2 gap-4"
              variants={staggerContainer(0.07, 0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="bg-surface p-4 rounded-lg border border-gray-700 hover:border-secondary transition-all duration-300 hover:shadow-[0_0_12px_rgba(0,255,255,0.15)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="text-xl font-bold" style={{ color: skill.color }}>{skill.icon}</div>
                    </div>
                    <span className="font-medium text-sm md:text-base">{skill.name}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          <div className="flex justify-center hidden md:flex hidden">
            {/* The rotating orb animation from original */}
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 w-20 h-20 rounded-full bg-surface flex items-center justify-center shadow-lg shadow-primary/20">
                <div className="text-lg font-bold text-text">Skills</div>
              </div>
              
              <div className="absolute top-0 left-0 w-full h-full rounded-full border-2 border-primary opacity-20"></div>
              
              <motion.div 
                className="absolute top-0 left-0 w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, ease: "linear", repeat: Infinity }}
              >
                {skills.map((skill, i) => {
                  const angle = (i * 360) / skills.length;
                  const radius = 140; // Desktop radius
                  const x = `calc(50% + ${Math.cos((angle * Math.PI) / 180) * radius}px)`;
                  const y = `calc(50% + ${Math.sin((angle * Math.PI) / 180) * radius}px)`;
                  
                  return (
                    <div 
                      key={i}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-surface flex items-center justify-center border-2 border-secondary z-10 shadow-lg"
                      style={{ left: x, top: y }}
                    >
                      <motion.div 
                        animate={{ rotate: -360 }}
                        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
                        className="text-xl font-bold" 
                        style={{ color: skill.color }}
                      >
                        {skill.icon}
                      </motion.div>
                    </div>
                  );
                })}
              </motion.div>

              <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(138, 43, 226, 0.2)" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(0, 255, 255, 0.2)" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="20" fill="none" stroke="rgba(255, 62, 107, 0.2)" strokeWidth="0.5" />
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
