
import React from 'react';
import { GOOGLE_MAPS_MENU_URL } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-blue rounded-full flex items-center justify-center">
               <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-bold tracking-tight uppercase text-slate-800">Snowa</span>
          </div>
          
          <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest text-slate-600">
            <a href="#hero" className="hover:text-sky-500 transition-colors">Home</a>
            <a href="#menu" className="hover:text-sky-500 transition-colors">Menu</a>
            <a href={GOOGLE_MAPS_MENU_URL} target="_blank" rel="noopener noreferrer" className="text-sky-500 font-bold hover:text-sky-600 transition-colors flex items-center">
              Official Menu
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            <a href="#location" className="hover:text-sky-500 transition-colors">Find Us</a>
            <a href="#assistant" className="hover:text-sky-500 transition-colors">Assistant</a>
          </div>
          
          <div className="md:hidden">
            <a href={GOOGLE_MAPS_MENU_URL} target="_blank" rel="noopener noreferrer" className="bg-sky-400 text-white px-4 py-2 rounded-full text-xs font-bold uppercase">
              Maps Menu
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
