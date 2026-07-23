'use client';
import { motion } from 'framer-motion';

export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* background*/}
      <div className="absolute inset-0 bg-[#030303]" />

      {/* Neon Aurora Glows */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-cyan-500/15 rounded-full blur-[140px]"
      />

      <motion.div
        animate={{
          x: [0, -120, 80, 0],
          y: [0, 100, -60, 0],
          scale: [1, 1.1, 1.3, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 -right-40 w-[700px] h-[700px] bg-purple-600/15 rounded-full blur-[160px]"
      />

      <motion.div
        animate={{
          x: [0, 90, -90, 0],
          y: [0, 120, 70, 0],
          scale: [1, 1.25, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-40 left-1/4 w-[650px] h-[650px] bg-blue-600/10 rounded-full blur-[150px]"
      />
    </div>
  );
}