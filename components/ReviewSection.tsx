
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../data';

const ReviewSection: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">
              What Our Guests Say
            </h2>
            <div className="w-20 h-1 bg-red-600 mb-8"></div>
            <p className="text-stone-600 text-lg mb-8">
              We take pride in our service and culinary expertise. Read feedback from our valued visitors in Dharke.
            </p>
            <div className="flex items-center gap-4">
              <div className="bg-stone-100 p-4 rounded-2xl text-center">
                <p className="text-3xl font-bold text-stone-900">4.7</p>
                <div className="flex text-yellow-500 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                </div>
                <p className="text-xs text-stone-400 uppercase tracking-tighter">Avg Rating</p>
              </div>
              <div className="bg-stone-100 p-4 rounded-2xl text-center">
                <p className="text-3xl font-bold text-stone-900">1.2k</p>
                <p className="text-xs text-stone-400 uppercase tracking-tighter">Reviews</p>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            {REVIEWS.map((review, idx) => (
              <div 
                key={review.id}
                className={`bg-stone-50 p-8 rounded-3xl relative transition-all duration-500 hover:bg-stone-100 hover:-translate-y-2 shadow-sm ${
                  idx === 1 ? 'md:translate-y-8' : ''
                }`}
              >
                <Quote size={40} className="text-red-100 absolute top-6 right-8" />
                <div className="flex text-yellow-500 mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-stone-700 italic text-lg mb-6 leading-relaxed">
                  "{review.comment}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-700 flex items-center justify-center text-white font-bold text-lg">
                    {review.user.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">{review.user}</h4>
                    <p className="text-stone-400 text-sm">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
