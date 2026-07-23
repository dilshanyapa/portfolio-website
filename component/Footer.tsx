'use client';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';
import { FaLaptopCode } from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#020202] text-white pt-20 pb-10 px-6 md:px-16 overflow-hidden border-t border-white/10">
      
      {/* Background Glow Accents */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[250px] bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Top Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand & Bio */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                <FaLaptopCode className="text-xl" />
              </div>
              <span className="text-2xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                Chanuka Dilshan
              </span>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Creative Full-Stack Developer & Tech Creator at XCODERS Lanka. Specializing in high-performance web applications, mobile apps, and immersive 3D digital experiences.
            </p>

            <div className="pt-2 text-xs text-gray-500">
              SLTC Research University • BAIT Student ID: 23DA2-0236
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-cyan-400 mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="/" className="hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="#skills" className="hover:text-cyan-400 transition-colors">Technical Stack</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Services</a></li>
              <li><a href="/projects" className="hover:text-cyan-400 transition-colors">Projects</a></li>
            </ul>
          </div>

          {/* Connect & Socials */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-purple-400 mb-6">Let's Connect</h4>
            <p className="text-gray-400 text-sm mb-4">Available for freelance projects, collaborations, and new opportunities.</p>
            
            <div className="flex gap-3">
              <a href="https://github.com/dilshanyapa" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all">
                <FaGithub className="text-lg" />
              </a>
              <a href="https://www.linkedin.com/in/chanuka-dilshan-a94504283/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all">
                <FaLinkedin className="text-lg" />
              </a>
              <a href="mailto:chanukadyapa@gmail.com" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-purple-400 hover:border-purple-400/50 transition-all">
                <FaEnvelope className="text-lg" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Chanuka Dilshan (XCODERS Lanka). All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1">
              Crafted with <span className="text-red-500">♥</span> in Sri Lanka
            </span>
            
            {/* Scroll to Top Button */}
            <button 
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-cyan-400 hover:text-black transition-all"
              title="Scroll to top"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}