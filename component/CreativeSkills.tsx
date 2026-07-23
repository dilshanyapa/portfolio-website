'use client';
import { motion } from 'framer-motion';
import { 
  FaMobileAlt, FaServer, FaBrain, FaPalette 
} from 'react-icons/fa';

export default function CreativeSkills() {
  const skillCategories = [
    {
      title: "Frontend & Mobile",
      icon: <FaMobileAlt className="text-cyan-400 text-3xl" />,
      skills: [
        { name: "Flutter & Dart", level: 90 },
        { name: "React / Next.js", level: 85 },
        { name: "UI/UX Design", level: 80 },
      ],
      tools: ["Flutter", "Dart", "React", "Tailwind", "Figma"]
    },
    {
      title: "Backend & Database",
      icon: <FaServer className="text-purple-400 text-3xl" />,
      skills: [
        { name: "PHP & Laravel", level: 90 },
        { name: "Java Backend", level: 75 },
        { name: "Databases (SQL & NoSQL)", level: 85 },
      ],
      tools: ["Laravel", "MySQL", "MongoDB", "PHP", "Java"]
    },
    {
      title: "AI, ML & IoT",
      icon: <FaBrain className="text-cyan-400 text-3xl" />,
      skills: [
        { name: "Machine Learning & AI", level: 75 },
        { name: "Data Science (Python)", level: 80 },
        { name: "IoT Systems", level: 70 },
      ],
      tools: ["Python", "TensorFlow", "Pandas", "Arduino", "IoT"]
    },
    {
      title: "Creative & Multimedia",
      icon: <FaPalette className="text-purple-400 text-3xl" />,
      skills: [
        { name: "Graphic Design", level: 85 },
        { name: "Video Editing", level: 80 },
      ],
      tools: ["Photoshop", "Premiere Pro", "Illustrator", "Figma"]
    }
  ];

  return (
    <section className="relative min-h-screen w-full bg-[#030303] text-white py-20 px-6 md:px-16 flex flex-col justify-center overflow-hidden">
      
      {/* Background Glowing Effects */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-cyan-400 border border-cyan-400/30 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase">
              EXPERTISE & ABILITIES
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold mt-4 tracking-tight">
              My Professional <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                Background Skills & Mastery
              </span>
            </h2>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-sm md:text-base max-w-sm"
          >
            Specialized in building full-stack applications, intelligent AI/ML models, IoT systems, and creative digital media.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ scale: 1.02, translateY: -5 }} // Mouse Hover Animation (Card moves up & scales)
              className="relative p-[2px] rounded-3xl overflow-hidden group shadow-2xl"
            >
              {/* Continuous Running Neon Border Light Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 opacity-75 group-hover:opacity-100 transition-opacity duration-300 animate-border-glow blur-[2px]" />
              
              {/* Card Inner Content */}
              <div className="relative backdrop-blur-xl bg-[#0a0a0a]/95 border border-white/10 p-8 rounded-3xl h-full flex flex-col justify-between">
                
                <div>
                  {/* Card Header with Icon Circle */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-400/50 transition-all duration-300">
                      {cat.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold group-hover:text-cyan-400 transition-colors">{cat.title}</h3>
                      <p className="text-gray-400 text-sm">Advanced domain module</p>
                    </div>
                  </div>

                  {/* Progress Bars */}
                  <div className="space-y-6">
                    {cat.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-2">
                        <div className="flex justify-between text-sm font-medium">
                          <span className="text-gray-300">{skill.name}</span>
                          <span className="text-cyan-400">{skill.level}%</span>
                        </div>
                        
                        {/* Track */}
                        <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 + sIdx * 0.1 }}
                            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 relative"
                          >
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_8px_#00f3ff]" />
                          </motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Tools & Logos */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">Tools & Technologies</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.tools.map((tool, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="text-xs bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-gray-200 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-300 transition-all duration-300 cursor-pointer"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}