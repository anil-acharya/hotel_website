
import React, { useState } from 'react';
import { Star, ChevronRight, Eye } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ onSelectItem }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Nepali', 'International', 'Fast Food', 'Italian'];

  const filteredItems = filter === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === filter || (filter === 'Nepali' && item.category === 'Nepali-Chinese'));

  return (
    <section className="py-24 bg-stone-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-4">Our Premium Menu</h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-8"></div>
          <p className="text-stone-600 max-w-2xl mx-auto text-lg">
            From authentic Nepali momos to Italian classics, our chefs use only the freshest local ingredients to craft every dish.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === cat 
                ? 'bg-red-700 text-white shadow-lg' 
                : 'bg-white text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {item.discountPrice && (
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                    Sale 50%
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => onSelectItem(item)}
                    className="bg-white text-stone-900 p-4 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-xl"
                  >
                    <Eye size={24} />
                  </button>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-stone-900">{item.name}</h3>
                  <div className="flex items-center text-yellow-500 text-sm font-bold">
                    <Star size={16} fill="currentColor" className="mr-1" />
                    {item.rating}
                  </div>
                </div>
                
                <p className="text-stone-500 text-sm mb-6 line-clamp-2">
                  {item.description}
                </p>

                <div className="mt-auto flex justify-between items-center">
                  <div>
                    {item.discountPrice ? (
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-red-600">NPR {item.discountPrice}</span>
                        <span className="text-sm text-stone-400 line-through">NPR {item.price}</span>
                      </div>
                    ) : (
                      <span className="text-2xl font-bold text-stone-900">NPR {item.price}</span>
                    )}
                  </div>
                  <button 
                    onClick={() => onSelectItem(item)}
                    className="text-stone-900 font-bold text-sm flex items-center group/btn"
                  >
                    Details <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
