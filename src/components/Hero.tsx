import React from 'react';
import { Play, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const heroVideo = {
  src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200',
  title: '2026 Showreel',
};

export const Hero: React.FC = () => {
  return (
    <section className="pt-24 pb-12 px-6 bg-white dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT: Headlines + CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-black tracking-tight leading-[1.05] text-black dark:text-white text-[clamp(2.5rem,5vw,4.5rem)] mb-6">
            Outshine Competitors with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Cinematic Video
            </span>{' '}
            that Drives Results
          </h1>

          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed max-w-lg">
            Premium visual narratives and high-converting edits crafted for industry leaders. Let's make something unforgettable.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-all hover:scale-105 shadow-lg shadow-blue-600/30"
            >
              View Portfolio <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent border-2 border-gray-200 dark:border-white/10 text-black dark:text-white font-bold rounded-full hover:border-blue-600 dark:hover:border-blue-600 transition-all"
            >
              Book Free Call
            </a>
          </div>
        </motion.div>

        {/* RIGHT: Single Video Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="group relative rounded-3xl overflow-hidden bg-gray-100 dark:bg-zinc-800 cursor-pointer h-[380px] md:h-[420px]"
        >
          <img
            src={heroVideo.src}
            alt={heroVideo.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
              <Play size={22} className="ml-1" fill="currentColor" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 p-6">
            <p className="text-white text-base font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">{heroVideo.title}</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
