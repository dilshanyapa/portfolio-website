'use client';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaExternalLinkAlt, FaGithub, FaArrowLeft } from 'react-icons/fa';
import Link from 'next/link';

export default function ProjectsPage() {
  
  const allProjects = [
    {
      title: "OpenLMS / Academic Portal",
      category: "Full-Stack Web App",
      description: "A comprehensive university learning management system built for tracking modules, assignments, and student data.",
      tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
      link: "https://github.com/dilshanyapa/OpenLMS"
    },
    {
      title: "XCODERS Digital Brand Platform",
      category: "Web Architecture & Branding",
      description: "Technology-focused digital brand entity and web platform featuring automated custom domain routing and modern UI.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "#"
    },
    {
      title: "Smart Pottery Business System",
      category: "Enterprise WBS & Portal",
      description: "Administrative system proposal and e-commerce infrastructure layout built for regional craft and pottery enterprises.",
      tech: ["Full-Stack", "Jira WBS", "Database Design"],
      link: "#"
    },
    {
      title: "IoT Smart Home Automation",
      category: "IoT & Hardware",
      description: "Automated hardware monitoring system utilizing microcontrollers and custom web-based dashboard controls.",
      tech: ["Arduino", "Python", "IoT", "React"],
      link: "#"
    },
    {
      title: "Machine Learning Student Analytics",
      category: "AI & Data Science",
      description: "Predictive model using Scikit-Learn and Pandas to evaluate student performance metrics and academic milestones.",
      tech: ["Python", "Pandas", "Scikit-Learn"],
      link: "#"
    },
    {
      title: "Mobile E-Commerce App Prototype",
      category: "Mobile Application",
      description: "Cross-platform mobile application prototype built with Flutter featuring smooth UI transitions and secure state management.",
      tech: ["Flutter", "Dart", "Provider"],
      link: "https://github.com/dilshanyapa/Fashion-Store-Application"
    }
  ];

  return (
    <main className="min-h-screen bg-[#030303] text-white py-20 px-6 md:px-16 relative overflow-hidden">
      
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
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
              COMPLETE PORTFOLIO
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mt-4 tracking-tight">
              All My Creative <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                Projects & Works
              </span>
            </h1>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProjects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, translateY: -5 }}
              className="relative p-[2px] rounded-3xl overflow-hidden group shadow-2xl"
            >
              {/* Neon Border Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 opacity-50 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
              
              <div className="relative backdrop-blur-xl bg-[#0a0a0a]/95 border border-white/10 p-8 rounded-3xl h-full flex flex-col justify-between">
                <div>
                  <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">{project.category}</span>
                  <h3 className="text-xl font-bold mt-2 mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, tIdx) => (
                      <span key={tIdx} className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-gray-300">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs text-gray-400">
                    <span className="hover:text-cyan-400 cursor-pointer flex items-center gap-1.5">
                      <FaGithub /> Repository
                    </span>
                    <a href={project.link} className="text-cyan-400 hover:underline flex items-center gap-1">
                      Live Demo <FaExternalLinkAlt className="text-[10px]" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </main>
  );
}