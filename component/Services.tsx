'use client';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaMobileAlt, FaBrain, FaPalette } from 'react-icons/fa';

export default function Services() {
  const servicesList = [
    {
      icon: <FaMobileAlt className="text-cyan-400 text-3xl" />,
      title: "Mobile App Development",
      description: "Building cross-platform, high-performance mobile applications using Flutter and modern frameworks with seamless UI.",
    },
    {
      icon: <FaLaptopCode className="text-purple-400 text-3xl" />,
      title: "Full-Stack Web Development",
      description: "Developing robust, scalable web applications and backends using PHP, Laravel, Java, and modern databases (SQL & NoSQL).",
    },
    {
      icon: <FaBrain className="text-cyan-400 text-3xl" />,
      title: "AI, ML & IoT Solutions",
      description: "Implementing intelligent machine learning models, data science analytics, and custom automated IoT systems.",
    },
    {
      icon: <FaPalette className="text-purple-400 text-3xl" />,
      title: "UI/UX & Graphic Design",
      description: "Designing user-centric interfaces, corporate branding, logos, and digital multimedia content with professional tools.",
    },
  ];

  return (
    <section className="relative min-h-screen w-full bg-[#030303] text-white py-24 px-6 md:px-16 flex flex-col justify-center overflow-hidden">
      
      {/* Background Glow Accents */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Heading Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-cyan-400 border border-cyan-400/30 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase">
              WHAT I OFFER
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold mt-4 tracking-tight">
              My Professional <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                Services & Expertise
              </span>
            </h2>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesList.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ scale: 1.02, translateY: -5 }}
              className="relative p-[2px] rounded-3xl overflow-hidden group shadow-2xl"
            >
              {/* Running Neon Border Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 opacity-50 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />

              {/* Card Inner Content */}
              <div className="relative backdrop-blur-xl bg-[#0a0a0a]/95 border border-white/10 p-8 rounded-3xl h-full flex flex-col justify-between">
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-cyan-400 font-semibold tracking-wider uppercase">Available for projects</span>
                  <span className="text-gray-500 group-hover:text-white transition-colors">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}