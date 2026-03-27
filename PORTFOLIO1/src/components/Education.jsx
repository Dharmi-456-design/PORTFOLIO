import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, Code, Brain } from 'lucide-react';

const educationData = [
  {
    title: 'Bachelor of Computer Science',
    institution: 'Swaminarayan University',
    date: '2025 - 2029',
    description: 'Focusing on full-stack development, including front-end and back-end technologies, databases, and cloud services.',
    icon: <BookOpen className="w-4 h-4" />
  },
  
  {
    title: 'Higher Secondary Education',
    institution: 'Noble School Of Science',
    date: 'June 2023 - March 2025',
    description: 'Specialized in computer networking, system administration, and basic programming concepts.',
    icon: <Brain className="w-4 h-4" />
  },

  {
    title: 'Secondary Education',
    institution: 'Grow More School',
    date: '2022 - 2023',
    description: 'Secondary education equips students with essential knowledge and skills, preparing them for higher education and future careers.',
    icon: <Code className="w-4 h-4" />
  },
];

const Education = () => {
  return (
    <section id="education" className="relative overflow-hidden py-20 text-text">
      <div className="absolute top-1/3 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-6">
        <h2 className="section-title">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex">
            {'Education'.split('').map((char, index) => (
              <span key={index}>{char}</span>
            ))}
          </motion.span>
        </h2>
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          className="w-24 h-1 bg-secondary mb-16 origin-left"
        ></motion.div>

        <div className="relative">
          {/* Timeline Center Line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute left-[24px] md:left-1/2 transform md:translate-x-[-50%] w-1 bg-gradient-to-b from-primary to-secondary"
          ></motion.div>

          {educationData.map((edu, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={index} className="relative flex flex-col md:flex-row md:items-center mb-16 last:mb-0">
                {/* Center Icon */}
                <div className="absolute left-[24px] md:left-1/2 transform -translate-x-1/2 flex items-center justify-center pointer-events-none z-10">
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.2 }}
                    className="w-12 h-12 rounded-full bg-surface border-4 border-secondary flex items-center justify-center shadow-lg shadow-black/50"
                  >
                    <GraduationCap className="text-secondary w-5 h-5" />
                  </motion.div>
                </div>

                {/* Card Container */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`ml-16 md:ml-0 md:w-1/2 ${isEven ? 'md:pr-16 md:text-right md:mr-auto' : 'md:pl-16 md:text-left md:ml-auto'}`}
                >
                  <div className="bg-surface p-6 rounded-xl border border-gray-700 hover:border-secondary transition-all duration-300 shadow-xl shadow-black/20">
                    <h3 className="text-xl font-bold mb-2 text-secondary">{edu.title}</h3>
                    
                    <div className={`flex items-center gap-2 mb-1 flex-wrap text-text-secondary ${isEven ? 'md:justify-end' : ''}`}>
                      <span className={isEven ? 'md:order-2' : ''}>{edu.icon}</span>
                      <span className={isEven ? 'md:order-1' : ''}>{edu.institution}</span>
                    </div>
                    
                    <div className={`flex items-center gap-2 mb-4 flex-wrap text-text-muted ${isEven ? 'md:justify-end' : ''}`}>
                      <span className={isEven ? 'md:order-2' : ''}><Calendar className="w-4 h-4" /></span>
                      <span className={isEven ? 'md:order-1' : ''}>{edu.date}</span>
                    </div>
                    
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {edu.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
