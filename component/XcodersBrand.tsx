'use client';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaCheckCircle, FaExternalLinkAlt } from 'react-icons/fa';

export default function XcodersBrand() {
  return (
    <section className="relative w-full bg-[#030303] text-white py-24 px-6 md:px-16 overflow-hidden flex flex-col items-center">
      
      {/* Background Glow Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        
        {/* Main Brand Card with Neon Border Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-[2px] rounded-3xl overflow-hidden shadow-2xl group"
        >
          {/* Running Neon Border Light Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 opacity-60 group-hover:opacity-100 transition-opacity duration-500 blur-sm animate-pulse" />

          {/* Card Inner Content */}
          <div className="relative backdrop-blur-xl bg-[#0a0a0a]/95 border border-white/10 p-8 md:p-14 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-10">
            
            {/* Left Side: Brand Info */}
            <div className="flex-1 text-center md:text-left">
              <span className="text-cyan-400 border border-cyan-400/30 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase">
                DIGITAL BRAND ENTITY
              </span>
              
              <h2 className="text-3xl md:text-5xl font-extrabold mt-4 tracking-tight">
                Powered by <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                  XCODERS Lanka
                </span>
              </h2>

              <p className="text-gray-400 text-sm md:text-base mt-4 leading-relaxed max-w-xl">
                A technology-focused digital brand entity specializing in custom software architectures, full-stack web and mobile application development, and secure domain routing solutions.
              </p>

              {/* Feature Tags */}
              <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-6">
                <div className="flex items-center gap-2 text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-gray-300">
                  <FaCheckCircle className="text-cyan-400" /> Custom Web Solutions
                </div>
                <div className="flex items-center gap-2 text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-gray-300">
                  <FaCheckCircle className="text-purple-400" /> Secure SSL & Routing
                </div>
                <div className="flex items-center gap-2 text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-gray-300">
                  <FaCheckCircle className="text-cyan-400" /> Mobile Prototypes
                </div>
              </div>
            </div>

            {/* Right Side: Company Logo Space */}
            <div className="w-full md:w-auto flex flex-col items-center justify-center">
              <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center p-6 shadow-inner group-hover:border-cyan-400/50 transition-all duration-300">
                
                { 
                 
                  <img src="/x_logo.png" alt="XCODERS Logo" className="w-full h-full object-contain" />
                }
                
                

              </div>

              {/* Action Button */}
              <a 
                href="https://xcoderslanka.live" 
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold px-6 py-2.5 rounded-xl text-sm hover:scale-105 transition-transform shadow-lg shadow-cyan-500/20"
              >
                <span>Visit Ecosystem</span>
                <FaExternalLinkAlt className="text-xs" />
              </a>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}