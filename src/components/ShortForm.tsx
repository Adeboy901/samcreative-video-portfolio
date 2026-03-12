import React from 'react';
import { Play } from 'lucide-react';

export const ShortForm: React.FC = () => {
  const shortFormVideos = [
    {
      id: 1,
      title: 'Fitness Reel',
      type: 'Instagram Reels',
      thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 2,
      title: 'Food POV Edit',
      type: 'TikTok',
      thumbnail: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      title: 'Fashion Promo',
      type: 'YouTube Shorts',
      thumbnail: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 4,
      title: 'Tech Review',
      type: 'TikTok',
      thumbnail: 'https://images.unsplash.com/photo-1526406915894-7bcd65f60845?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <section id="short-form" className="py-12 px-6 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-2">
              Short-Form & Vertical
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              High-retention edits designed specifically for TikTok, Reels, and Shorts.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {shortFormVideos.map((item) => (
            <a 
              key={item.id} 
              href={`#short-${item.id}`}
              aria-label={`View the ${item.title} short-form video`}
              className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-gray-100 dark:bg-zinc-800 block focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-600 transition-shadow duration-500"
            >
              <img 
                src={item.thumbnail} 
                alt="" 
                role="presentation"
                className="w-full h-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)]" />
              
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[clamp(2.5rem,4vw,3.5rem)] aspect-square bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-[600ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]">
                  <Play size={20} className="ml-1" fill="currentColor" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 p-4 w-full translate-y-3 group-hover:translate-y-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)]">
                <p className="text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">{item.type}</p>
                <h3 className="text-white text-lg font-bold text-balance">{item.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
