
import React from 'react';
import { X, Star, CheckCircle, ShoppingCart } from 'lucide-react';
import { MenuItem } from '../types';
import { REVIEWS } from '../data';

interface MenuItemDetailProps {
  item: MenuItem;
  onClose: () => void;
}

const MenuItemDetail: React.FC<MenuItemDetailProps> = ({ item, onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stone-900/90 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-white w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in slide-in-from-bottom-10 duration-500 flex flex-col md:flex-row">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        {/* Image Section */}
        <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Section */}
        <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-stone-100 text-stone-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              {item.category}
            </span>
            <div className="flex items-center text-yellow-500 font-bold ml-auto">
              <Star size={18} fill="currentColor" className="mr-1" />
              {item.rating}
              <span className="text-stone-400 font-normal ml-2 text-sm">({item.reviewCount} reviews)</span>
            </div>
          </div>

          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">{item.name}</h2>
          
          <div className="flex items-baseline gap-4 mb-6">
            {item.discountPrice ? (
              <>
                <span className="text-3xl font-bold text-red-600">NPR {item.discountPrice}</span>
                <span className="text-lg text-stone-400 line-through">NPR {item.price}</span>
              </>
            ) : (
              <span className="text-3xl font-bold text-stone-900">NPR {item.price}</span>
            )}
          </div>

          <div className="space-y-6 mb-8 text-stone-600 leading-relaxed">
            <p>{item.fullDescription}</p>
            
            <div>
              <h4 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
                Ingredients & Highlights
              </h4>
              <ul className="grid grid-cols-2 gap-2">
                {item.ingredients.map((ing, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <CheckCircle size={16} className="text-green-500" />
                    {ing}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-stone-100 pt-8 mb-8">
            <h4 className="font-bold text-stone-900 mb-4">Customer Experience</h4>
            <div className="space-y-4">
              {REVIEWS.slice(0, 2).map((rev) => (
                <div key={rev.id} className="bg-stone-50 p-4 rounded-xl">
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-stone-900">{rev.user}</span>
                    <div className="flex text-yellow-500">
                      {[...Array(rev.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                  </div>
                  <p className="text-sm text-stone-600 italic">"{rev.comment}"</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4 sticky bottom-0 bg-white pt-4">
            <button className="flex-1 bg-red-700 hover:bg-red-800 text-white py-4 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2">
              <ShoppingCart size={20} /> Add to Cart
            </button>
            <button className="bg-stone-100 hover:bg-stone-200 text-stone-900 px-8 py-4 rounded-xl font-bold transition-all">
              Book a Table
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuItemDetail;
