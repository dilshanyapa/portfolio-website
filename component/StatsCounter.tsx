'use client';
import { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCheckCircle, FaCalendarAlt, FaUsers, FaAward } from 'react-icons/fa';


function Counter({ value, suffix = "" }: { value: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // milliseconds
      const increment = value / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function StatsCounter() {
  const stats = [
    {
      icon: <FaCheckCircle className="text-cyan-400 text-3xl" />,
      value: 500,
      suffix: "+",
      label: "WORKS COMPLETED",
    },
    {
      icon: <FaCalendarAlt className="text-purple-400 text-3xl" />,
      value: 5,
      suffix: "",
      label: "YEARS OF EXPERIENCE",
    },
    {
      icon: <FaUsers className="text-cyan-400 text-3xl" />,
      value: 50,
      suffix: "+",
      label: "TOTAL CLIENTS",
    },
    {
      icon: <FaAward className="text-purple-400 text-3xl" />,
      value: 5,
      suffix: "",
      label: "CERTIFICATES WON",
    },
  ];

  return (
    <section className="relative w-full bg-[#030303] text-white py-20 px-6 md:px-16 overflow-hidden">
      
      {/* Background Glow Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ scale: 1.03, translateY: -5 }}
              className="relative p-[2px] rounded-3xl overflow-hidden group shadow-2xl"
            >
              {/* Running Neon Border Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 opacity-40 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
              
              {/* Card Inner Content */}
              <div className="relative backdrop-blur-xl bg-[#0a0a0a]/95 border border-white/10 p-8 rounded-3xl h-full flex flex-col items-center text-center justify-center">
                
                {/* Icon Container */}
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all duration-300">
                  {stat.icon}
                </div>

                {/* Animated Number Counter */}
                <h3 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </h3>

                {/* Label */}
                <p className="text-gray-400 text-xs md:text-sm font-semibold tracking-wider uppercase">
                  {stat.label}
                </p>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}