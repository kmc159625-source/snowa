
import React, { useState } from 'react';
import { MENU_ITEMS, GOOGLE_MAPS_MENU_URL } from '../constants';
import { Category, MenuItem } from '../types';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  
  const categories: (Category | 'All')[] = ['All', 'Bingsu', 'Savory', 'Bakery', 'Drinks'];
  
  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Menu</h2>
          <div className="w-20 h-1 bg-sky-200 mx-auto mb-8"></div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-sky-400 text-white shadow-lg scale-105' 
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="group relative bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(159,211,232,0.3)] hover:bg-white cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                {item.popular && (
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-xs font-bold text-sky-500 uppercase tracking-widest shadow-md z-10">
                    Most Popular
                  </div>
                )}
              </div>
              <div className="p-10">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-slate-800 group-hover:text-sky-500 transition-colors duration-300">{item.name}</h3>
                  <span className="text-xl font-bold text-sky-500">{item.price}</span>
                </div>
                <p className="text-slate-500 leading-relaxed italic line-clamp-3">{item.description}</p>
                <div className="mt-6 flex items-center text-sky-400 text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                  View Details
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="mt-20 text-center">
          <div className="inline-block p-1 bg-gradient-to-r from-sky-300 via-blue-400 to-sky-300 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <a 
              href={GOOGLE_MAPS_MENU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-4 bg-white px-10 py-6 rounded-[1.8rem] transition-colors hover:bg-slate-50"
            >
              <div className="bg-sky-100 p-3 rounded-2xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-sky-500 uppercase tracking-[0.2em] mb-1">Live Menu</p>
                <h4 className="text-2xl font-bold text-slate-800">View Official Menu on Google Maps</h4>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
          <p className="mt-6 text-slate-400 text-sm">See real-time pricing and user photos on our Google Maps profile.</p>
        </div>
      </div>
    </section>
  );
};

export default Menu;
