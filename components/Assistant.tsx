
import React, { useState } from 'react';
import { getPairingRecommendation } from '../services/gemini';

const Assistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse(null);
    const result = await getPairingRecommendation(query);
    setResponse(result);
    setIsLoading(false);
  };

  return (
    <section id="assistant" className="py-24 bg-sky-50 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl border border-sky-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-sky-200 via-sky-400 to-sky-200"></div>
          
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Snowa AI Assistant</h2>
            <p className="text-slate-500 italic">Not sure what to try? Ask our AI for the perfect pairing!</p>
          </div>

          <form onSubmit={handleSubmit} className="mb-10">
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., What should I pair with spicy Tteokbokki?"
                className="w-full px-8 py-5 rounded-full border-2 border-slate-100 focus:border-sky-300 focus:ring-0 outline-none pr-32 transition-all shadow-sm"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="absolute right-3 top-2 bottom-2 px-6 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 disabled:bg-slate-400 transition-all"
              >
                {isLoading ? 'Thinking...' : 'Ask'}
              </button>
            </div>
          </form>

          {response && (
            <div className="bg-sky-50/50 rounded-3xl p-8 border border-sky-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-sky-400 flex-shrink-0 flex items-center justify-center text-white font-bold">AI</div>
                <p className="text-lg text-slate-700 leading-relaxed font-medium">
                  {response}
                </p>
              </div>
            </div>
          )}
          
          {!response && !isLoading && (
            <div className="flex flex-wrap justify-center gap-3">
              {['Spicy pairings', 'Gluten-free snacks', 'Best summer Bingsu', 'New arrival items'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(`Tell me about ${tag.toLowerCase()}`)}
                  className="px-4 py-2 bg-slate-50 rounded-full text-sm text-slate-400 hover:text-sky-500 hover:bg-white transition-all border border-transparent hover:border-sky-100"
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Assistant;
