'use client';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaLaptopCode, FaRocket, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#030303] text-white py-20 px-6 md:px-16 relative overflow-hidden">
      
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        
        {/* Back to Home Button */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-sm text-cyan-400 bg-white/5 border border-white/10 px-4 py-2 rounded-xl hover:bg-white/10 transition-all"
          >
            <FaArrowLeft /> Back to Home
          </Link>
        </div>

        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-cyan-400 border border-cyan-400/30 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase">
              ABOUT ME
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mt-4 tracking-tight">
              Get to Know <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                My Story & Background
              </span>
            </h1>
          </motion.div>
        </div>

        {/* Bio & Profile Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20 items-center">
          
          {/* Profile Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative p-[2px] rounded-3xl overflow-hidden group shadow-2xl mx-auto w-full max-w-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 opacity-50 blur-sm" />
            <div className="relative backdrop-blur-xl bg-[#0a0a0a] p-3 rounded-3xl">
              <img src="/myimg.jpg" alt="Chanuka Dilshan" className="rounded-2xl w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
          </motion.div>

          {/* Description Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 space-y-6 backdrop-blur-xl bg-[#0a0a0a]/95 border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-cyan-400">Creative Full-Stack Developer & Tech Creator</h3>
            <p className="text-gray-300 text-base leading-relaxed">
              I am an undergraduate student enrolled in the Bachelor of Applied Information Technology (BAIT) program at Sri Lanka Technological Campus (SLTC Research University). My academic and personal focus revolves around building high-performance software architectures, full-stack applications, and interactive digital interfaces.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Alongside my university curriculum, I manage a technology-focused digital brand entity named <strong className="text-white">XCODERS</strong>, through which I deploy custom web platforms, automated domain routing systems, and mobile prototypes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <FaCheckCircle className="text-cyan-400" /> Full-Stack Development
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <FaCheckCircle className="text-purple-400" /> Mobile App Prototypes
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <FaCheckCircle className="text-cyan-400" /> AI, ML & Data Analytics
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <FaCheckCircle className="text-purple-400" /> UI/UX & Brand Design
              </div>
            </div>
          </motion.div>

        </div>

        {/* Education & Experience Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="backdrop-blur-xl bg-[#0a0a0a]/95 border border-white/10 p-8 rounded-3xl shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                <FaGraduationCap className="text-xl" />
              </div>
              <div>
                <span className="text-xs text-cyan-400 font-semibold">2023 - Present</span>
                <h4 className="text-xl font-bold">Academic Journey</h4>
              </div>
            </div>
            <h5 className="text-sm font-medium text-gray-300 mb-2">Sri Lanka Technological Campus (SLTC)</h5>
            <p className="text-gray-400 text-sm leading-relaxed">
              Enrolled in Bachelor of Applied Information Technology (BAIT). Specializing in software engineering, database management, computer networking, and system design.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="backdrop-blur-xl bg-[#0a0a0a]/95 border border-white/10 p-8 rounded-3xl shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-purple-400">
                <FaRocket className="text-xl" />
              </div>
              <div>
                <span className="text-xs text-purple-400 font-semibold">2024 - Present</span>
                <h4 className="text-xl font-bold">XCODERS Brand Entity</h4>
              </div>
            </div>
            <h5 className="text-sm font-medium text-gray-300 mb-2">Founder & Lead Developer</h5>
            <p className="text-gray-400 text-sm leading-relaxed">
              Managing digital brand expansion, custom domain setups, cloud mail routing configurations, and full-stack client web solutions under the XCODERS umbrella.
            </p>
          </motion.div>

        </div>

      </div>
    </main>
  );
}