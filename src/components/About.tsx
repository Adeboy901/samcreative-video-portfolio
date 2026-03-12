import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="why-me" className="pt-8 pb-24 px-6 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Main Grid structure matching benchmark */}
        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          
          {/* Main Video Block (Get to know Me) spans 2 columns */}
          <div className="lg:col-span-2 bg-[#f8f8f8] dark:bg-[#161616] rounded-[2rem] p-4 md:p-8 flex flex-col justify-between group">
            <div className="aspect-[16/10] bg-gray-200 dark:bg-zinc-800 rounded-2xl overflow-hidden relative mb-8">
               <img 
                 src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=2000" 
                 alt="Intro Video" 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none group-hover:bg-black/30 transition-colors">
                 <div className="w-16 h-16 bg-black/50 backdrop-blur-md rounded-md flex items-center justify-center text-white">
                   <Play size={24} className="ml-1" fill="currentColor" />
                 </div>
               </div>
            </div>
            <div>
               <div className="flex gap-4 text-xs font-semibold text-gray-500 mb-4">
                 <span><span className="text-blue-500">#</span> video</span>
                 <span><span className="text-blue-500">#</span> samcreative</span>
                 <span><span className="text-blue-500">#</span> subscribe</span>
               </div>
               <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">Get to know Me</h2>
               <p className="text-gray-600 dark:text-gray-400 mb-6">Let's create magic! A clip showing the range of services i can render.</p>
               <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-colors w-full md:w-auto text-sm">
                 Watch Video <ArrowRight size={16} className="ml-2" />
               </a>
            </div>
          </div>

          {/* Sidebar stack spanning 1 column */}
          <div className="flex flex-col gap-6 lg:h-full">
            
            {/* Top Card: Hello / Welcome */}
            <div className="bg-[#f8f8f8] dark:bg-[#161616] rounded-[2rem] p-8 flex-1">
              <h4 className="text-blue-600 font-bold text-xs tracking-widest uppercase mb-6">Welcome</h4>
              
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-4xl font-bold text-black dark:text-white leading-[1.1] max-w-[150px]">
                  Hello!<br />I'm Sam
                </h2>
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-4 border-white dark:border-[#222]">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" alt="Sam" className="w-full h-full object-cover" />
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                I craft visual narratives that captivate and drive sales and results for your brand
              </p>

              <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-colors text-sm">
                Get More Results <ArrowRight size={16} className="ml-2" />
              </a>
            </div>

            {/* Bottom Card: Tool Box (Red card) */}
            <div className="bg-blue-600 rounded-[2rem] p-8 flex-1 text-white">
              <h3 className="text-2xl font-bold mb-8">My Tool Box</h3>
              
              <div className="space-y-6">
                {[
                  { name: 'Adobe Premiere Pro', val: 90 },
                  { name: 'Adobe After Effects', val: 90 },
                  { name: 'Da Vinci Resolve', val: 90 },
                  { name: 'Adobe Photoshop', val: 90 }
                ].map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm font-bold mb-2">
                      <span>{skill.name}</span>
                      <span>{skill.val}%</span>
                    </div>
                    <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden">
                      <div className="h-full bg-white rounded-full" style={{ width: `${skill.val}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
