import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-white/5 relative z-10 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-text-secondary text-sm">
          © {new Date().getFullYear()} Dharmi Patel. All rights reserved.
        </p>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <span>Designed with</span>
          <Heart className="text-red-500 fill-red-500 w-4 h-4 animate-pulse" />
          <span>by Dharmi</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
