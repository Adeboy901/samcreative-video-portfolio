import React from 'react';
import { Menu, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Why Me', href: '#why-me' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
];

export const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between relative">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-blue-600">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4L20 12L4 20V4Z" />
            </svg>
          </div>
          <div className="text-xl font-medium tracking-tight text-black dark:text-white">
            Sam<span className="font-light text-gray-500">creative</span>
          </div>
        </div>

        {/* Centered Nav Links — Zelios-style expanding pill hover */}
        <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="group relative px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              {/* Expanding pill fill — scales from center on hover */}
              <span className="absolute inset-0 z-0 scale-0 rounded-full bg-blue-50 dark:bg-blue-900/20 transition-transform duration-300 ease-out group-hover:scale-100" />
              <span className="relative z-10">{label}</span>
            </a>
          ))}
        </div>

        {/* Right: Theme toggle + CTA */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Enable light theme' : 'Enable dark theme'}
            className="p-2.5 rounded-full bg-gray-100 dark:bg-[#1a1a1a] text-black dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#222] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#contact" className="hidden md:flex items-center justify-center px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-full transition-all">
            Book Free Meeting
          </a>
          <button className="md:hidden p-2 text-black dark:text-white">
            <Menu size={24} />
          </button>
        </div>

      </div>
    </nav>
  );
};
