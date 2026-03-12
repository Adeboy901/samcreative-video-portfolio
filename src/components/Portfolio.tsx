import React, { useEffect, useRef } from 'react';
import { Play, ArrowUpRight, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  'Commercial Videos',
  'Corporate Films',
  'Social Media Content',
  'Music Videos',
  'Brand Stories',
  'Short-Form Reels',
];

const row1Items = [
  { id: 1, title: 'Travel Agency Promo', type: 'Commercial', thumbnail: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=1200' },
  { id: 2, title: 'Website Demo Reel', type: 'Motion Graphics', thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200' },
  { id: 3, title: 'Veolia Brand Film', type: 'Commercial', thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200' },
  { id: 4, title: 'Tech Startup Launch', type: 'Promo', thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200' },
  { id: 5, title: 'Fitness App Ad', type: 'Social Media', thumbnail: 'https://images.unsplash.com/photo-1517836357463-d25dfe09ce1e?auto=format&fit=crop&q=80&w=1200' },
];

const row2Items = [
  { id: 6, title: 'Real Estate Cinematic', type: 'Cinematic', thumbnail: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200' },
  { id: 7, title: 'Music Video Edit', type: 'Creative', thumbnail: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f0a47b?auto=format&fit=crop&q=80&w=1200' },
  { id: 8, title: 'Corporate Interview', type: 'Documentary', thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200' },
  { id: 9, title: 'E-commerce Campaign', type: 'Commercial', thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200' },
  { id: 10, title: 'Documentary Feature', type: 'Corporate', thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1200' },
];

const row3Items = [
  { id: 11, title: 'Product Launch Film', type: 'Commercial', thumbnail: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&q=80&w=1200' },
  { id: 12, title: 'Lifestyle Brand Reel', type: 'Social Media', thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200' },
  { id: 13, title: 'Sports Highlight Cut', type: 'Creative', thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=1200' },
  { id: 14, title: 'Fashion Collection', type: 'Cinematic', thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1200' },
  { id: 15, title: 'Event Highlight Reel', type: 'Corporate', thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200' },
];

type Item = typeof row1Items[0];

// Individual video card
const VideoCard: React.FC<{ item: Item; compact?: boolean }> = ({ item, compact }) => (
  <a
    href={`#project-${item.id}`}
    className={`group relative flex-shrink-0 rounded-2xl overflow-hidden block select-none ${
      compact ? 'w-[320px] h-[200px]' : 'w-[420px] h-[260px]'
    }`}
  >
    <img
      src={item.thumbnail}
      alt={item.title}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
      draggable={false}
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-11 h-11 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500">
        <Play size={16} className="ml-0.5" fill="currentColor" />
      </div>
    </div>
    <div className="absolute bottom-0 left-0 p-4">
      <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-0.5">{item.type}</p>
      <h3 className="text-white text-sm font-bold">{item.title}</h3>
    </div>
  </a>
);

// Horizontal scroll-driven row
const ScrollRow: React.FC<{
  items: Item[];
  direction: 'left' | 'right';
  initialOffset?: number;
  compact?: boolean;
}> = ({ items, direction, initialOffset = 0, compact }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const update = () => {
      const drift = window.scrollY * 0.055;
      const x = direction === 'right' ? drift + initialOffset : -drift - initialOffset;
      el.style.transform = `translateX(${x}px)`;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [direction, initialOffset]);

  const displayItems = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden py-2">
      <div
        ref={rowRef}
        className="flex gap-4 will-change-transform"
        style={{ transform: `translateX(${initialOffset}px)` }}
      >
        {displayItems.map((item, i) => (
          <VideoCard key={`${item.id}-${i}`} item={item} compact={compact} />
        ))}
      </div>
    </div>
  );
};

export const Portfolio: React.FC = () => {
  return (
    <section
      id="portfolio"
      className="py-24 bg-black transition-colors duration-300 rounded-3xl mx-4 my-6 overflow-hidden"
    >
      {/* TOP: text column left + scroll row right */}
      <div className="max-w-7xl mx-auto px-8 mb-10">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">

          {/* Left: heading + subtitle + CTA + service tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            <div>
              <p className="text-blue-500 font-bold uppercase tracking-widest text-xs mb-3">Portfolio</p>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-[1.05] mb-4">
                Creative Storytelling that Converts
              </h2>
              <p className="text-gray-400 text-base leading-relaxed mb-6">
                From brand films to social-first reels — crafted to captivate and drive real results.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-all hover:scale-105 shadow-lg shadow-blue-600/30"
              >
                Start a Project <ArrowRight size={18} />
              </a>
            </div>

            {/* Service tags — below the text */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
              {services.map((service) => (
                <a
                  key={service}
                  href="#contact"
                  className="group flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-gray-400 text-sm font-medium hover:border-blue-500 hover:text-blue-400 hover:bg-blue-900/20 transition-all duration-300"
                >
                  {service}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: vertical scroll row beside the text */}
          <div className="relative overflow-hidden rounded-2xl h-[460px]">
            {/* Top and bottom vignette on the side row */}
            <div className="pointer-events-none absolute top-0 left-0 right-0 h-20 z-10 bg-gradient-to-b from-black to-transparent rounded-t-2xl" />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 z-10 bg-gradient-to-t from-black to-transparent rounded-b-2xl" />
            <div className="flex gap-4 h-full">
              {/* Column A — scrolls up (CSS animation) */}
              <div className="flex flex-col gap-4 animate-scroll-up shrink-0">
                {[...row1Items, ...row1Items].map((item, i) => (
                  <div
                    key={i}
                    className="group relative w-56 h-36 flex-shrink-0 rounded-xl overflow-hidden cursor-pointer"
                  >
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
                  </div>
                ))}
              </div>
              {/* Column B — scrolls down (CSS animation) */}
              <div className="flex flex-col gap-4 animate-scroll-down shrink-0 mt-[-60px]">
                {[...row2Items, ...row2Items].map((item, i) => (
                  <div
                    key={i}
                    className="group relative w-56 h-36 flex-shrink-0 rounded-xl overflow-hidden cursor-pointer"
                  >
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
                  </div>
                ))}
              </div>
              {/* Column C — scrolls up again, depth effect */}
              <div className="flex flex-col gap-4 animate-scroll-up shrink-0 mt-[-30px]">
                {[...row3Items, ...row3Items].map((item, i) => (
                  <div
                    key={i}
                    className="group relative w-56 h-36 flex-shrink-0 rounded-xl overflow-hidden cursor-pointer"
                  >
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM: 2 full-bleed horizontal scroll rows */}
      <div className="relative">
        {/* Left vignette */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-40 z-10 bg-gradient-to-r from-black via-black/80 to-transparent rounded-r-3xl" />
        {/* Right vignette */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-40 z-10 bg-gradient-to-l from-black via-black/80 to-transparent rounded-l-3xl" />

        <div className="space-y-4">
          <ScrollRow items={row2Items} direction="right" initialOffset={-80} />
          <ScrollRow items={row3Items} direction="left" initialOffset={-120} />
        </div>
      </div>

    </section>
  );
};
