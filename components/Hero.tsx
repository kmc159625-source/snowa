
import React from 'react';
import { CAFE_INFO } from '../constants';

const Hero: React.FC = () => {
  const heroImages = [
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1582719202047-76d3432ee323?auto=format&fit=crop&q=80&w=400',
  ];

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-sky-100 rounded-full blur-3xl opacity-50 -z-10"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 -z-10"></div>
      
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-8xl font-bold mb-6 text-slate-900 leading-tight">
          A Taste of <span className="text-sky-400 italic">Snowy</span> Bliss
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto">
          Experience authentic Korean Bingsu, Kimbap, and Bakery delights in the heart of Germantown.
        </p>
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <a 
            href="#menu" 
            className="px-8 py-4 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all transform hover:-translate-y-1 shadow-lg"
          >
            Explore Menu
          </a>
          <a 
            href="#location" 
            className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-full font-semibold hover:bg-slate-50 transition-all shadow-sm"
          >
            Visit Us
          </a>
        </div>
      </div>
      
      {/* Featured Images Strip */}
      <div className="mt-20 flex overflow-x-auto pb-10 space-x-6 no-scrollbar snap-x">
        {heroImages.map((src, i) => (
          <div key={i} className="flex-shrink-0 w-64 h-80 rounded-2xl overflow-hidden shadow-xl snap-center rotate-1 hover:rotate-0 transition-transform duration-300">
            <img 
              src={src} 
              alt={`Cafe Specialty ${i}`} 
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
