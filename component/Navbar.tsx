'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname(); 

 
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <motion.nav 
      className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-black/80 border-b border-white/10"
    >
      <Link href="/" className="text-xl font-bold">
        Chanuka<span className="text-neon-cyan">.Dev</span>
      </Link>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 text-sm font-medium items-center">
        {navLinks.map((link) => {
          const isActive = pathname === link.href; 
          return (
            <Link 
              key={link.name} 
              href={link.href} 
              className={`relative py-1 transition-colors ${
                isActive ? 'text-neon-cyan font-semibold' : 'text-gray-300 hover:text-neon-cyan'
              }`}
            >
              {link.name}

              {isActive && (
                <motion.div 
                  layoutId="underline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-neon-cyan shadow-[0_0_8px_#00f3ff]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>

      <Link 
        href="/contact" 
        className="hidden md:block px-4 py-2 rounded-full border border-neon-cyan text-neon-cyan text-xs hover:bg-neon-cyan hover:text-black transition-all"
      >
        Hire Me
      </Link>

      {/* Mobile Hamburger Button */}
      <button className="md:hidden text-white text-xl" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-black/90 border-b border-white/10 flex flex-col items-center gap-6 py-8 md:hidden"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.name}
                  href={link.href} 
                  onClick={() => setIsOpen(false)} 
                  className={`text-base transition-colors ${
                    isActive ? 'text-neon-cyan font-bold underline underline-offset-8' : 'text-gray-300 hover:text-neon-cyan'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}