import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
      alert("Message sending simulation completed.");
    }, 1500);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 text-text">
      <div className="absolute top-1/4 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-6">
        <h2 className="section-title">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex">
            {'Get In Touch'.split('').map((char, index) => (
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <div className="bg-surface p-8 rounded-2xl border border-gray-700 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <input 
                    type="text" 
                    id="name" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-[rgba(0,0,0,0.3)] border border-gray-700 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors peer" 
                    placeholder=" "
                  />
                  <label 
                    htmlFor="name" 
                    className="absolute text-sm text-text-muted duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-surface px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-2"
                  >
                    Name
                  </label>
                </div>
                
                <div className="relative">
                  <input 
                    type="email" 
                    id="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-[rgba(0,0,0,0.3)] border border-gray-700 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors peer" 
                    placeholder=" "
                  />
                  <label 
                    htmlFor="email" 
                    className="absolute text-sm text-text-muted duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-surface px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-2"
                  >
                    Email
                  </label>
                </div>
                
                <div className="relative">
                  <textarea 
                    id="message" 
                    required
                    rows="5"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-[rgba(0,0,0,0.3)] border border-gray-700 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors peer" 
                    placeholder=" "
                  ></textarea>
                  <label 
                    htmlFor="message" 
                    className="absolute text-sm text-text-muted duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-surface px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-6 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-2"
                  >
                    Message
                  </label>
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn w-full magnetic-hover flex items-center justify-center gap-2 group"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <h3 className="text-2xl font-bold mb-6 text-secondary">Let's Connect</h3>
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              I'm always open to discussing product design work or partnership opportunities. Feel free to reach out to me!
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface border border-gray-700 flex items-center justify-center shrink-0">
                  <Mail className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Email</h4>
                  <a href="mailto:dharmi.patel.cg@gmail.com" className="text-text-secondary hover:text-secondary transition-colors">
                    dharmi.patel.cg@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface border border-gray-700 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Location</h4>
                  <p className="text-text-secondary">Ahmedabad, India</p>
                </div>
              </div>
            </div>
            
            <h4 className="text-lg font-bold mb-4">Social Profiles</h4>
            <div className="flex gap-4">
              <a href="https://github.com/Dharmi-456-design" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-surface border border-gray-700 flex items-center justify-center magnetic-hover text-text hover:text-secondary hover:border-secondary transition-colors">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/dharmi-patel-b565322a1/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-surface border border-gray-700 flex items-center justify-center magnetic-hover text-text hover:text-secondary hover:border-secondary transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="https://x.com/PATEL_DHARMI225" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-surface border border-gray-700 flex items-center justify-center magnetic-hover text-text hover:text-secondary hover:border-secondary transition-colors">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/dhaarmi_22/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-surface border border-gray-700 flex items-center justify-center magnetic-hover text-text hover:text-secondary hover:border-secondary transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
