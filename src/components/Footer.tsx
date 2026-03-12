import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#0a0a0a] py-12 px-6 border-t border-gray-200 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-black tracking-tighter text-black dark:text-white">
          SamCreative<span className="text-blue-600">.</span>
        </div>
        
        <div className="flex gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400">
          {['Term of use', 'Privacy Policy'].map((label) => (
            <a key={label} href="#" className="group relative px-4 py-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
              <span className="absolute inset-0 z-0 scale-0 rounded-full bg-blue-50 dark:bg-blue-900/20 transition-transform duration-300 ease-out group-hover:scale-100" />
              <span className="relative z-10">{label}</span>
            </a>
          ))}
        </div>
        
        <p className="text-sm text-gray-500 dark:text-gray-500">
          &copy; {new Date().getFullYear()} SamCreative. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
