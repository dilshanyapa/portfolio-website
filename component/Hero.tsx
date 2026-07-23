'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Scene from './Scene'; 
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';


export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 md:pt-24 flex flex-col md:flex-row items-center justify-center p-6 md:p-12 overflow-hidden">
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>


      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full md:w-1/2"
      >
        <div className="text-neon-cyan border border-neon-cyan/30 px-3 py-1 rounded-full text-xs inline-block mb-4">
          AVAILABLE FOR HIRE
        </div>
        <h1 className="text-6xl md:text-8xl font-bold leading-tight">
          Hello, I'm <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">
            Chanuka Dilshan
          </span>
        </h1>
        <p className="mt-6 text-gray-400 text-lg max-w-lg">
          Creative Developer specializing in high-performance digital experiences and 3D web design.
        </p>
        
        <div className="flex flex-col gap-6 mt-8">
          <div className="flex gap-4">
            <Link href="/contact" className="bg-neon-cyan text-black px-8 py-3 rounded-lg font-bold hover:scale-105 transition-transform">Hire Me</Link>
            <Link href="/projects" className="border border-white/20 px-8 py-3 rounded-lg hover:bg-white/10 transition-all">View Projects</Link>
          </div>
          
          <div className="flex items-center gap-3">
            <a href="https://github.com/dilshanyapa" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-neon-cyan hover:border-neon-cyan/50 hover:bg-white/10 transition-all">
              <FaGithub className="text-xl" />
            </a>
            <a href="https://www.linkedin.com/in/chanuka-dilshan-a94504283/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-neon-cyan hover:border-neon-cyan/50 hover:bg-white/10 transition-all">
              <FaLinkedin className="text-xl" />
            </a>
            <a href="https://www.facebook.com/chanukadilsha760312106" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-neon-cyan hover:border-neon-cyan/50 hover:bg-white/10 transition-all">
              <FaFacebook className="text-xl" />
            </a>
          </div>
        </div>
       
      
        

      </motion.div>

      {/* Profile Image (Glassmorphism card) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="relative z-10 w-full md:w-1/3 mt-12 md:mt-0"
      >
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-2 rounded-3xl shadow-2xl">
          <img src="/myimg.jpg" alt="Chanuka" className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-500" />
        </div>
      </motion.div>
    </section>
  );
}