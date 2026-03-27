import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, FileText, Play } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: 'ForMe',
    description: 'Health-focused apparel and wearable product brand.',
    image: 'https://formelife.com/cdn/shop/files/FORME_Website_Golf_page_hero.png?v=1731456847',
    tags: ['HTML/CSS'],
    live: 'https://dharmi-forme-clone.netlify.app/',
    code: 'https://github.com/Dharmi-456-design/6th-website',
    
  },
  {
    title: 'Ownd!',
    description: 'Ownd! is a youth-focused fashion and lifestyle brand..',
    image: 'https://www.ownd.in/cdn/shop/files/Desk_1_329bf6f3-2c0d-4b2f-86af-a07b7493bb4f.jpg?v=1758612505&width=1600',
    tags: ['HTML/CSS'],
    live: 'https://dharmi-ownd-clone.netlify.app/',
    code: 'https://github.com/Dharmi-456-design/Ownd',
    
  },
  {
    title: 'Mercor',
    description: 'U.S.-based AI-powered hiring and talent marketplace..',
    image: 'https://res.cloudinary.com/dtkzxbcjx/image/upload/v1740156747/Screenshot_2025-02-21_221308_uqsfq2.png',
    tags: ['HTML/CSS'],
    live: 'https://dharmi-mercor-clone.netlify.app/',
    code: 'https://github.com/Dharmi-456-design/Mercor',
    
  },
  {
    title: 'Brand Me',
    description: 'This project focuses on creative UI design, structured content presentation, and smooth user interactions, making it ideal for personal portfolios or freelancer websites..',
    image: 'https://res.cloudinary.com/dtkzxbcjx/image/upload/v1740156966/igvbvpgmgyzkbrthcdma.png',
    tags: ['React'],
    live: 'https://dharmi-brandme-clone.netlify.app/',
    code: 'https://github.com/Dharmi-456-design/4th-website',
    
  },
  {
    title: 'Gen-Z',
    description: 'GEN‑Z is a modern, responsive web template built with React and Vite, designed for fast and seamless user experiences.',
    image: 'https://musical-starship-57b2a7.netlify.app/assets/hero-Jz0ycX1P.jpg',
    tags: ['React'],
    live: 'https://musical-starship-57b2a7.netlify.app/login',
    code: 'https://github.com/Dharmi-456-design/GEN-Z',
    
  },
  {
    title: 'Humpy Farms',
    description: 'This project focuses on creative UI design, structured content presentation, and smooth user interactions, making it ideal for personal portfolios or freelancer websites.',
    image: 'https://res.cloudinary.com/dtkzxbcjx/image/upload/v1747942311/Screenshot_2025-05-23_005646_qd6hzt.png',
    tags: ['React'],
    live: 'https://dharmi-humpyfarm-clone.netlify.app/',
    code: 'https://github.com/Dharmi-456-design/HumpyFarms',
   
  },
  
];

const categories = ['All', 'HTML/CSS', 'React'];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter(
    (project) => activeCategory === 'All' || project.tags.includes(activeCategory)
  );

  return (
    <section id="projects" className="relative overflow-hidden py-20 text-text">
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-6">
        <h2 className="section-title">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex">
            {'Featured Projects'.split('').map((char, index) => (
              <span key={index}>{char === ' ' ? '\u00A0' : char}</span>
            ))}
          </motion.span>
        </h2>
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          className="w-24 h-1 bg-secondary mb-16 origin-left"
        ></motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full border-2 transition-all duration-300 magnetic-hover ${
                activeCategory === category
                  ? 'bg-secondary text-background border-secondary'
                  : 'bg-transparent border-gray-600 hover:border-secondary text-text-muted hover:text-text'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="min-h-[600px]">
          <AnimatePresence>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="project-card group"
                >
                  <div className="relative overflow-hidden rounded-xl bg-surface h-full flex flex-col transform transition-transform duration-500 border border-[rgba(255,255,255,0.05)] hover:border-secondary hover:-translate-y-2">
                    <div className="relative h-60 overflow-hidden">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                        <div className="p-4">
                          <div className="flex gap-2 mb-2 flex-wrap">
                            {project.tags.map(tag => (
                              <span key={tag} className="text-xs py-1 px-2 rounded bg-primary/70 backdrop-blur-sm text-white">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-bold mb-2 text-secondary">{project.title}</h3>
                      <p className="mb-4 line-clamp-3 text-sm text-text-secondary flex-1">{project.description}</p>
                      
                      <div className="flex flex-wrap gap-4 mt-auto">
                        {project.live && (
                          <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-secondary hover:underline magnetic-hover">
                            <ExternalLink size={16} /> Live Demo
                          </a>
                        )}
                        {project.code && (
                          <a href={project.code} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-secondary hover:underline magnetic-hover">
                            <FaGithub size={16} /> Code
                          </a>
                        )}
                        {project.api && (
                          <a href={project.api} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-secondary hover:underline magnetic-hover">
                            <FileText size={16} /> API Docs
                          </a>
                        )}
                        {project.video && (
                          <button className="flex items-center gap-1 text-sm text-secondary hover:underline magnetic-hover">
                            <Play size={16} /> Demo Video
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
