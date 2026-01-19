
import React from 'react';
import { Flame, Clock } from 'lucide-react';

interface SpecialOfferProps {
  onClaim: () => void;
}

const SpecialOffer: React.FC<SpecialOfferProps> = ({ onClaim }) => {
  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-stone-900 text-white p-8 md:p-16 flex flex-col md:flex-row items-center gap-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/20 blur-3xl rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-600/10 blur-3xl rounded-full"></div>
          
          <div className="flex-1 z-10">
            <div className="inline-flex items-center gap-2 bg-red-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 animate-pulse">
              <Flame size={14} /> Hot Offer
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">50% OFF on Pizza</h2>
            <p className="text-stone-400 text-lg md:text-xl mb-8 max-w-lg">
              Enjoy our signature Farmhouse Pizza at half the price! Freshly baked, extra cheese, and loaded with love. Available for a limited time only.
            </p>
            <div className="flex flex-wrap gap-8 items-center">
              <button 
                onClick={onClaim}
                className="bg-white text-stone-900 px-8 py-4 rounded-xl font-bold hover:bg-stone-200 transition-all shadow-xl"
              >
                Order Now
              </button>
              <div className="flex items-center gap-2 text-stone-400">
                <Clock size={20} />
                <span className="font-medium">Offer ends in 48 hours</span>
              </div>
            </div>
          </div>

          <div className="flex-1 relative z-10 w-full md:w-auto flex justify-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1574129656652-2587c0a15827?auto=format&fit=crop&q=80&w=600" 
                alt="Delicious Pizza" 
                className="rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 w-full max-w-sm"
              />
              <div className="absolute -top-6 -right-6 bg-yellow-500 text-stone-900 w-24 h-24 rounded-full flex flex-col items-center justify-center font-bold shadow-xl transform -rotate-12">
                <span className="text-xs uppercase">Only</span>
                <span className="text-xl">NPR 300</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;
