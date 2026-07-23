'use client';
import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 bg-[#030303]/80 backdrop-blur-md flex flex-col items-center justify-center">
     
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full shadow-[0_0_15px_#00f3ff]"
      />
      
    
      <motion.p
        initial={{ opacity: 0.5 }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="mt-4 text-sm font-medium text-cyan-400 tracking-widest uppercase"
      >
        Loading Experience...
      </motion.p>
    </div>
  );
}