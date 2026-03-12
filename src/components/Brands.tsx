import React from 'react';

const brands = [
  { name: 'Adobe', icon: '🎨' },
  { name: 'Spotify', icon: '🎵' },
  { name: 'Netflix', icon: '🎬' },
  { name: 'Google', icon: '🔍' },
  { name: 'Amazon', icon: '📦' },
  { name: 'Apple', icon: '🍎' },
  { name: 'Meta', icon: '🌐' },
  { name: 'Samsung', icon: '📱' },
];

export const Brands: React.FC = () => {
  return (
    <section className="py-12 bg-white dark:bg-[#0a0a0a] transition-colors duration-300 border-y border-gray-100 dark:border-white/5">
      <p className="text-center text-xs font-bold tracking-widest text-gray-400 dark:text-gray-500 uppercase mb-8">
        Trusted By Top Brands
      </p>

      {/*
        Seamless marquee:
        - EXACTLY 2 copies of the items
        - CSS animates translateX(0) → translateX(-50%)
        - At -50% the second copy is at the exact position the first was at the start
        - The browser loops back to 0, making it perfectly seamless
      */}
      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max">
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="mx-10 flex items-center gap-3 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default shrink-0"
            >
              <span className="text-2xl">{brand.icon}</span>
              <span className="text-lg font-black uppercase tracking-widest">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
