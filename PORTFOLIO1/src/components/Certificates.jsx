import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const certificates = [
  {
    title: 'Hackathon 2025',
    issuer: 'SU Hackathon',
    date: 'March 2025',
    image: 'https://media.licdn.com/dms/image/v2/D4D22AQHZnNnTlie2RQ/feedshare-shrink_480/B4DZ0wSFjyGgAk-/0/1774631541309?e=1776297600&v=beta&t=waH_NR0bpcFiTjQT9sV3zRLPPhUkFPTybJgvcPYVNww',
        description: 'Showcased innovative solutions and teamwork in a high-pressure hackathon environment.',

    link: 'https://media.licdn.com/dms/image/v2/D4D22AQHZnNnTlie2RQ/feedshare-shrink_480/B4DZ0wSFjyGgAk-/0/1774631541309?e=1776297600&v=beta&t=waH_NR0bpcFiTjQT9sV3zRLPPhUkFPTybJgvcPYVNww'
  },

  {
    title: 'B10X',
    issuer: 'B10X',
    date: 'January 2026',
    image: 'https://media.licdn.com/dms/image/v2/D5622AQFgt9_mwwc6dQ/feedshare-shrink_800/B56Zun94vWHgAg-/0/1768049577982?e=1775088000&v=beta&t=-JrCfvXFMjlxyGqCQ4FEHab0KfbGnSxeRbZk6xCwk7w',
        description: 'Gained practical knowledge in Azure cloud computing and project deployment.',

    link: 'https://media.licdn.com/dms/image/v2/D5622AQFgt9_mwwc6dQ/feedshare-shrink_480/B56Zun94vWHgAY-/0/1768049577982?e=1776297600&v=beta&t=MejaLuxDXnlKu-YhrkHBlDzRaINFPPVGVZft45MDJmY'
    
  },
  {
    title: 'Introduction to C',
    issuer: 'Sololearn',
    date: 'December 2025',
    image: 'https://media.licdn.com/dms/image/v2/D5622AQFBEga9WfMBNg/feedshare-shrink_480/B56ZucHZNmJgAY-/0/1767850743589?e=1776297600&v=beta&t=nVGHax6bykKwhsPFLNJTMeA2yWf7Uex2G_YR7tOYSXE',
        description: 'Learned the fundamentals of C programming, including loops, functions, and data structures.',

        link: 'https://media.licdn.com/dms/image/v2/D5622AQFBEga9WfMBNg/feedshare-shrink_1280/B56ZucHZNmJgAs-/0/1767850743533?e=1776297600&v=beta&t=45Ggitv8iOpeNCVOdRVjFjj1sKTzQlf7qURKuNbG2Ks'
  },
  {
    title: 'Introduction to HTML',
    issuer: 'Simplilearn',
    date: 'January 2026',
    image: 'https://media.licdn.com/dms/image/v2/D5622AQE7eik97PZdvQ/feedshare-shrink_800/B56Zun6dCUHIAg-/0/1768048677641?e=1775088000&v=beta&t=sEMPj0sh5fBK85OPPm1xtFfCD6CX_vcWpGjLk-gLNr8',
        description: 'Mastered HTML basics to create structured web pages with semantic elements and media.',

      link: 'https://media.licdn.com/dms/image/v2/D5622AQHT1ZtknPYBLg/feedshare-shrink_480/B56Zure46VG0AY-/0/1768108562580?e=1776297600&v=beta&t=y6PlHCXeJL5WlU65oYR1paXEZ2XI3T5lidVo2cCB5Uo'
  },
  {
    title: 'GitHub Copilot',
    issuer: 'GitHub',
    date: 'March 2026',
    image: 'https://media.licdn.com/dms/image/v2/D4D22AQFZD5BY59KfZg/feedshare-shrink_800/B4DZzgjK_JIAAc-/0/1773293842705?e=1775088000&v=beta&t=Oh1WoKCEOBglfXtjReCke0MP_UohLRJyTI4DvP2zMyU',
        description: 'Leveraged GitHub Copilot to accelerate coding workflows and improve code quality.',

    link: 'https://media.licdn.com/dms/image/v2/D5622AQFgt9_mwwc6dQ/feedshare-shrink_480/B56Zun94vWHgAY-/0/1768049577982?e=1776297600&v=beta&t=MejaLuxDXnlKu-YhrkHBlDzRaINFPPVGVZft45MDJmY'
    
  },

  
  
];

const Certificates = () => {
  return (
    <section id="certificates" className="relative overflow-hidden py-20 text-text">
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-6">
        <h2 className="section-title">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex">
            {'Certificates'.split('').map((char, index) => (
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificates.map((cert, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="certificate-card group"
            >
              <div className="relative bg-surface rounded-xl overflow-hidden border border-gray-700 hover:border-secondary transition-all duration-300 h-full flex flex-col md:flex-row shadow-lg shadow-black/30">
                <div className="md:w-1/3 h-40 md:h-auto relative overflow-hidden">
                  <img src={cert.image} alt={cert.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute top-2 left-2 bg-primary rounded-full p-2">
                    <Award className="text-white w-5 h-5" />
                  </div>
                </div>
                <div className="p-6 md:w-2/3 flex flex-col">
                  <div className="mb-1 text-sm text-text-muted">
                    {cert.issuer} • {cert.date}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-secondary">{cert.title}</h3>
                  <p className="mb-4 text-sm text-text-secondary flex-1">
                    {cert.description}
                  </p>
                  {cert.tags && cert.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {cert.tags.map(tag => (
                        <span key={tag} className="text-xs py-1 px-2 rounded-full bg-primary/30 text-secondary backdrop-blur-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {cert.link && (
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-secondary hover:underline magnetic-hover mt-auto">
                      <ExternalLink size={16} /> View Certificate
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
