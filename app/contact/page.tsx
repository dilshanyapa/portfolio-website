'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaArrowLeft, FaPaperPlane, FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import Link from 'next/link';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    
  };

  return (
    <main className="min-h-screen bg-[#030303] text-white py-20 px-6 md:px-16 relative overflow-hidden">
      
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />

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
              GET IN TOUCH
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mt-4 tracking-tight">
              Let's Build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                Something Amazing Together
              </span>
            </h1>
          </motion.div>
        </div>

        {/* Contact Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          {/* Left Side: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="backdrop-blur-xl bg-[#0a0a0a]/95 border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-3">Contact Information</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Feel free to reach out for freelance projects, collaborations, technical inquiries, or digital brand consultations via XCODERS.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                  <FaEnvelope className="text-xl" />
                </div>
                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Email Address</span>
                  <p className="text-sm font-medium text-white">chanukadyapa@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-purple-400">
                  <FaPhoneAlt className="text-lg" />
                </div>
                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Phone / WhatsApp</span>
                  <p className="text-sm font-medium text-white">+94 78 5474 511</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                  <FaMapMarkerAlt className="text-xl" />
                </div>
                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Location</span>
                  <p className="text-sm font-medium text-white">Bandarawela, Sri Lanka</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6 border-t border-white/10">
              <span className="text-xs text-gray-500 uppercase tracking-wider block mb-4">Connect on Socials</span>
              <div className="flex gap-4">
                <a href="https://github.com/dilshanyapa" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all">
                  <FaGithub className="text-xl" />
                </a>
                <a href="https://www.linkedin.com/in/chanuka-dilshan-a94504283/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all">
                  <FaLinkedin className="text-xl" />
                </a>
                <a href="https://www.facebook.com/chanukadilsha760312106" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all">
                  <FaFacebook className="text-xl" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative p-[2px] rounded-3xl overflow-hidden shadow-2xl group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 opacity-50 blur-sm" />
            
            <div className="relative backdrop-blur-xl bg-[#0a0a0a]/95 border border-white/10 p-8 md:p-10 rounded-3xl">
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-400 text-cyan-400 flex items-center justify-center mx-auto text-2xl">
                    ✓
                  </div>
                  <h4 className="text-xl font-bold">Message Sent Successfully!</h4>
                  <p className="text-gray-400 text-sm">Thank you for reaching out. I will get back to you as soon as possible.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs bg-white/10 px-4 py-2 rounded-xl hover:bg-white/20 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Your Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Your Email</label>
                    <input 
                      type="email" 
                      required
                      placeholder="john@example.com" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Message</label>
                    <textarea 
                      rows={4}
                      required
                      placeholder="Write your message here..." 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold text-sm flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-lg shadow-cyan-500/20 cursor-pointer"
                  >
                    <span>Send Message</span>
                    <FaPaperPlane className="text-xs" />
                  </button>
                </form>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </main>
  );
}