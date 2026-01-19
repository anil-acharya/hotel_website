
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-black border-t border-white/10">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-red-700 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4 shadow-xl">
            H
          </div>
          <h2 className="text-3xl font-serif font-bold text-white mb-2">Hari Hotel</h2>
          <p className="text-stone-500 tracking-widest uppercase text-xs">Since 2010 • Dharke, Dhading</p>
        </div>
        
        <div className="w-full h-px bg-white/5 mb-8"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-stone-500 text-sm">
            © {new Date().getFullYear()} Hari Hotel & Restaurant. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-stone-500 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-stone-500 hover:text-white transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-stone-500 hover:text-white transition-colors text-sm">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
