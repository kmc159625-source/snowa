
import React from 'react';
import { CAFE_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="location" className="bg-slate-900 text-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          <div>
            <h4 className="text-2xl font-bold mb-6 italic text-sky-300">Visit Us</h4>
            <address className="not-italic text-slate-400 text-lg leading-loose">
              {CAFE_INFO.address}<br />
              <a href={`tel:${CAFE_INFO.phone.replace(/\D/g,'')}`} className="hover:text-white transition-colors">{CAFE_INFO.phone}</a><br />
              <a href={`mailto:${CAFE_INFO.email}`} className="hover:text-white transition-colors">{CAFE_INFO.email}</a>
            </address>
          </div>
          
          <div>
            <h4 className="text-2xl font-bold mb-6 italic text-sky-300">Our Hours</h4>
            <ul className="text-slate-400 text-lg leading-loose">
              <li className="flex justify-between border-b border-slate-800 pb-2 mb-2">
                <span>Monday</span>
                <span className="text-red-400">{CAFE_INFO.hours.mon}</span>
              </li>
              <li className="flex justify-between">
                <span>Tue - Sun</span>
                <span>{CAFE_INFO.hours.tueSun}</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-2xl font-bold mb-6 italic text-sky-300">Socials</h4>
            <div className="flex space-x-6">
              <a href="#" className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all">
                IG
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all">
                FB
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all">
                MAP
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} {CAFE_INFO.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
