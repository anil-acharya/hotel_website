
import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

interface HeroProps {
  onMenuClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onMenuClick }) => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 scale-105"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000")',
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-white">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4 animate-in slide-in-from-left duration-700">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <span className="text-sm font-medium tracking-widest uppercase text-stone-300">
              Best Rated in Dhading
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight animate-in slide-in-from-left duration-1000">
            Taste the Best Food in <span className="text-red-500">Dharke</span>
          </h1>
          
          <p className="text-lg md:text-xl text-stone-300 mb-8 max-w-lg leading-relaxed animate-in slide-in-from-left duration-1200">
            Experience premium Nepali hospitality combined with world-class flavors. Whether it's a quick stop or a cozy stay, Hari Hotel welcomes you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom duration-1000">
            <button 
              onClick={onMenuClick}
              className="bg-red-700 hover:bg-red-800 text-white px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all transform hover:translate-x-2"
            >
              View Menu <ArrowRight size={20} />
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-lg font-bold transition-all">
              Book a Table
            </button>
          </div>
        </div>
      </div>

      {/* Floating Badge */}
      <div className="absolute bottom-10 right-10 hidden lg:block animate-bounce">
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-white text-center">
          <p className="text-3xl font-bold">50%</p>
          <p className="text-xs uppercase tracking-widest opacity-80">Off on Pizzas</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
