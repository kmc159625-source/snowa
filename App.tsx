
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Assistant from './components/Assistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  const momentImages = [
    'https://images.unsplash.com/photo-1554124448-6d75a332fdf4?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1579954115545-a95591f28bee?auto=format&fit=crop&q=80&w=600',
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        
        {/* Aesthetic Stats / Banner Section */}
        <section className="bg-slate-900 text-white py-12 flex flex-wrap justify-around items-center px-4 overflow-hidden relative">
          <div className="absolute inset-0 bg-sky-500/10 blur-3xl rounded-full"></div>
          <div className="z-10 text-center px-4 py-6">
            <span className="block text-4xl font-bold mb-1">10+</span>
            <span className="text-sky-300 uppercase tracking-widest text-xs">Bingsu Flavors</span>
          </div>
          <div className="z-10 text-center px-4 py-6">
            <span className="block text-4xl font-bold mb-1">100%</span>
            <span className="text-sky-300 uppercase tracking-widest text-xs">Fresh Ingredients</span>
          </div>
          <div className="z-10 text-center px-4 py-6">
            <span className="block text-4xl font-bold mb-1">Bakery</span>
            <span className="text-sky-300 uppercase tracking-widest text-xs">Made Daily</span>
          </div>
        </section>

        <Menu />
        
        <Assistant />

        {/* Gallery / Instagram Section */}
        <section className="py-24 bg-white px-4">
          <div className="max-w-7xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Moments at Snowa</h2>
            <p className="text-slate-500 italic">Share your experience with #SnowaMemphis</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {momentImages.map((src, i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden shadow-sm group">
                <img 
                  src={src} 
                  alt={`Cafe Moment ${i}`} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
