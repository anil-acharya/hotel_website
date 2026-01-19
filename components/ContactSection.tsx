
import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section className="py-24 bg-stone-950 text-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Contact Us</h2>
            <p className="text-stone-400 text-lg mb-12 max-w-lg">
              Planning a visit or have a question? Our team is available 24/7 to assist you. Drop us a message or find us on the highway.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <MapPin size={24} className="text-red-500" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 text-white">Our Location</h4>
                  <p className="text-stone-400">Dharke, Dhading, Prithvi Highway, Nepal</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <Phone size={24} className="text-red-500" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 text-white">Call Reservations</h4>
                  <p className="text-stone-400">+977 123456789, +977 9876543210</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <Mail size={24} className="text-red-500" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 text-white">General Inquiries</h4>
                  <p className="text-stone-400">info@harihotel.com.np</p>
                </div>
              </div>
            </div>

            <div className="mt-16 flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <button key={idx} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-bold text-stone-900 mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-stone-600 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-600 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-stone-600 mb-2">Subject</label>
                <select className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all">
                  <option>Table Reservation</option>
                  <option>Food Inquiry</option>
                  <option>Room Booking</option>
                  <option>Events & Catering</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-stone-600 mb-2">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us how we can help..."
                  className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                ></textarea>
              </div>
              <button className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.02]">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
