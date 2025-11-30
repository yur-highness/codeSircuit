import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Code2, ChevronRight } from 'lucide-react';
import gsap from 'gsap';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Navbar entry animation
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.2
    });
  }, []);

  useEffect(() => {
    // Mobile menu animation
    if (menuRef.current) {
      if (isOpen) {
        gsap.to(menuRef.current, {
          height: 'auto',
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
          display: 'block'
        });
      } else {
        gsap.to(menuRef.current, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => gsap.set(menuRef.current, { display: 'none' })
        });
      }
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Problems', href: '#' },
    { name: 'Contests', href: '#' },
    { name: 'Discuss', href: '#' },
    { name: 'Explore', href: '#' },
  ];

  return (
    <nav 
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-gray-950/70 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-brand-400 text-white shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-shadow duration-300">
              <Code2 size={20} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              AlgoMaster
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Log in
            </a>
            <a
              href="#"
              className="group relative inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-brand-600 rounded-full overflow-hidden transition-all duration-300 hover:bg-brand-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
            >
              <span>Sign up</span>
              <ChevronRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-400 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        ref={menuRef} 
        className="md:hidden overflow-hidden h-0 bg-gray-950 border-b border-white/10"
        style={{ display: 'none' }}
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col space-y-3">
             <a href="#" className="block px-3 py-2 text-center text-base font-medium text-gray-300 hover:text-white">
              Log in
            </a>
            <a
              href="#"
              className="flex items-center justify-center w-full px-4 py-3 text-base font-medium text-white bg-brand-600 rounded-lg hover:bg-brand-500 transition-colors"
            >
              Sign up
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};