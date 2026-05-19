/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Palette, 
  Layout, 
  Cpu, 
  MessageSquare,
  Menu,
  X,
  Smartphone,
  MapPin,
  Phone,
  Clock
} from "lucide-react";
import { useState, useEffect } from "react";

const PROJECTS = [
  {
    id: 1,
    title: "E-Commerce Application",
    description: "A fully functional e-commerce store with integrated payment systems and inventory management.",
    tech: ["React", "Node.js", "MongoDB"],
    image: "https://picsum.photos/seed/ecommerce/600/400"
  },
  {
    id: 2,
    title: "Social Media Dashboard",
    description: "A comprehensive dashboard for users featuring real-time data visualization and analytics.",
    tech: ["Next.js", "Tailwind", "D3.js"],
    image: "https://picsum.photos/seed/dashboard/600/400"
  },
  {
    id: 3,
    title: "Educational Portal",
    description: "A high-performance platform facilitating seamless interaction between students and teachers.",
    tech: ["TypeScript", "Firebase", "Motion"],
    image: "https://picsum.photos/seed/edu/600/400"
  }
];

const SKILLS = [
  { name: "Web Development", icon: <Code2 className="w-6 h-6" />, level: "Expert" },
  { name: "UI/UX Design", icon: <Palette className="w-6 h-6" />, level: "Advanced" },
  { name: "Frontend Architecture", icon: <Layout className="w-6 h-6" />, level: "Expert" },
  { name: "Backend Systems", icon: <Cpu className="w-6 h-6" />, level: "Intermediate" }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsTransitioning(true);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      setIsTransitioning(false);
    }, 600);
  };

  const scrollToTop = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setIsTransitioning(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-gray-100 font-sans selection:bg-blue-500/30 mesh-gradient relative" lang="en">
      {/* Page Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-blue-600 z-[100] flex items-center justify-center"
          >
            <div className="text-4xl font-black text-white italic tracking-tighter uppercase">
              Loading<span className="animate-pulse">.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "glass-morphism py-3 shadow-2xl shadow-black/50" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={scrollToTop}
            className="text-2xl font-black tracking-tighter uppercase cursor-pointer group"
          >
            GHULAM<span className="text-blue-500 group-hover:animate-ping inline-block">.</span>
          </motion.div>

          {/* Desktop Menu - Centered */}
          <div className="hidden md:flex flex-1 justify-center items-center gap-12 text-center">
            {["Home", "About", "Skills", "Projects", "Contact"].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => handleNavClick(e, item.toLowerCase())}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="hover:text-blue-400 transition-all text-[10px] font-black uppercase tracking-[0.3em] relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-blue-500 after:transition-all hover:after:w-full"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="w-[100px] flex justify-end">
             <button className="md:hidden text-gray-100" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
            <div className="hidden md:block">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="cursor-pointer p-2 bg-white/5 border border-white/10 rounded-full"
              >
                <Mail className="w-4 h-4 text-gray-400" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#020617]/95 glass-morphism border-b border-white/5 overflow-hidden"
            >
              <div className="flex flex-col p-8 gap-6 text-center">
                {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => {
                      setIsMenuOpen(false);
                      handleNavClick(e, item.toLowerCase());
                    }}
                    className="text-lg font-bold uppercase tracking-widest hover:text-blue-400"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6 sm:px-12">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start text-left z-10"
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <div className="w-24 h-[1px] bg-gradient-to-r from-blue-500 to-transparent" />
            </div>

            <h1 className="text-5xl md:text-7xl mb-4 leading-[0.8] title-chrome uppercase">
                GHULAM<br/>MUSTAFA
            </h1>
            
            <div className="flex items-center gap-4 mb-8">
                <h2 className="text-xl md:text-3xl font-black uppercase tracking-tight text-white whitespace-nowrap">
                  WEBSITE DEVELOPER <span className="text-blue-400 text-2xl mx-1">X</span> GRAPHIC DESIGNER
                </h2>
                <div className="w-3 h-10 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
            </div>

            <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-lg leading-relaxed font-light">
              Bridging the gap between high-performance engineering and pixel-perfect design. Architecting futuristic digital ecosystems with the MERN stack, Adobe Illustrator, Photoshop, Canva, and CapCut.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
              <motion.button
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="pill-button pill-button-primary"
              >
                Explore Work
              </motion.button>
              <motion.button
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="pill-button"
              >
                Initiate Contact
              </motion.button>
            </div>
          </motion.div>

          {/* Right Side: Image Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative group img-container" onClick={scrollToTop}>
              {/* Spinning Ring */}
              <div className="tech-ring w-[350px] h-[350px] md:w-[500px] md:h-[500px] cursor-pointer">
                <div className="absolute inset-0 rounded-full border border-white/10" />
                
                {/* Inner Content Box */}
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-white/5 bg-slate-900 relative">
                  {/* Neon Background Text */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
                    <span className="text-[120px] font-black opacity-[0.1] select-none uppercase rotate-12 neon-text-bg tracking-tighter">
                      Developer
                    </span>
                  </div>
                  
                  <img 
                    src="https://i.pinimg.com/736x/1f/50/32/1f50326f5869d88dde4643be85c50fc6.jpg" 
                    alt="Ghulam Mustafa"
                    className="w-full h-full object-cover opacity-90 grayscale group-hover:grayscale-0 transition-all duration-700 relative z-10"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Tech Labels */}
                  <div className="absolute top-[20%] right-[15%] bg-blue-500/10 backdrop-blur-md border border-blue-500/30 px-3 py-1 rounded text-[10px] font-bold tracking-widest text-blue-400 uppercase shadow-[0_0_10px_rgba(59,130,246,0.2)]">RYECT</div>
                  <div className="absolute bottom-[25%] left-[10%] bg-white/5 backdrop-blur-md border border-white/10 px-3 py-1 rounded text-[10px] font-bold tracking-widest text-white uppercase">HTML</div>
                  <div className="absolute top-[45%] left-[5%] bg-white/5 backdrop-blur-md border border-white/10 px-3 py-1 rounded text-[10px] font-bold tracking-widest text-gray-400 uppercase">CSS</div>
                </div>
              </div>
              
              {/* Circular Lines Background */}
              <div className="absolute -inset-10 border border-white/5 rounded-full -z-10" />
              <div className="absolute -inset-20 border border-white/[0.02] rounded-full -z-10" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-white/[0.02] relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-blue-500" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">About Narrative</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tight mb-8 text-white leading-none">
              CRAFTING<br/>THE FUTURE
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed max-w-xl font-light">
              <p>
                I am a passionate <span className="text-white font-bold tracking-widest">FULL-STACK ARCHITECT</span> and <span className="text-white font-bold tracking-widest">VISUAL STORYTELLER</span> dedicated to pushing the boundaries of digital aesthetics.
              </p>
              <p>
                My work lies at the intersection of technical precision and creative expression. By mastering the MERN stack and professional design tools, I deliver high-performance solutions that resonate with users.
              </p>
            </div>
            
            <div className="flex gap-12 mt-12">
              <div>
                <div className="text-5xl font-black text-white mb-2 italic">05<span className="text-blue-500 text-xl">+</span></div>
                <div className="text-[9px] font-bold uppercase tracking-[0.4em] text-gray-600">Years of Code</div>
              </div>
              <div>
                <div className="text-5xl font-black text-white mb-2 italic">50<span className="text-blue-500 text-xl">+</span></div>
                <div className="text-[9px] font-bold uppercase tracking-[0.4em] text-gray-600">Global Launch</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-slate-900 border border-white/5 overflow-hidden group relative">
              <div className="absolute inset-0 bg-blue-500/10 z-10 mix-blend-overlay group-hover:bg-transparent transition-all duration-700" />
              <img 
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop" 
                alt="Workspace" 
                className="w-full h-full object-cover grayscale opacity-50 contrast-125 group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute bottom-0 left-0 w-full p-12 bg-gradient-to-t from-[#020617] to-transparent z-20">
                <div className="text-[9px] font-bold uppercase tracking-[0.5em] text-blue-400 mb-4">Base of Operations</div>
                <div className="text-2xl font-black uppercase text-white tracking-widest italic">Pakistan</div>
              </div>
            </div>
            {/* Design accents */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border border-blue-500/20 -z-10 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-500/5 blur-[100px] -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center mb-28 text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.5em] text-blue-500 mb-6 underline decoration-2 underline-offset-8">Cognitive Toolkit</span>
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-white">EXPERTISE</h2>
            <p className="mt-4 text-gray-600 max-w-sm uppercase text-[10px] tracking-[0.4em] font-bold leading-loose">Engineered for performance, designed for impact</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SKILLS.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 p-10 border border-white/[0.03] hover:border-blue-500/30 transition-all group relative overflow-hidden"
              >
                <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.08] transition-all text-8xl rotate-12">
                  {skill.icon}
                </div>
                <div className="mb-8 text-blue-500/50 group-hover:text-blue-400 transition-colors">
                  {skill.icon}
                </div>
                <h3 className="text-sm font-black uppercase tracking-widest mb-3 text-white">{skill.name}</h3>
                <div className="flex items-center gap-2">
                  <div className="h-[1px] w-4 bg-blue-500" />
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 group-hover:text-gray-300">{skill.level}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
           <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center mb-28 text-center"
           >
            <span className="text-xs font-bold uppercase tracking-[0.5em] text-blue-500 mb-6 underline decoration-2 underline-offset-8">Artifacts</span>
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-white">PORTFOLIO</h2>
            <p className="mt-4 text-gray-600 max-w-sm uppercase text-[10px] tracking-[0.4em] font-bold leading-loose">A curated collection of high-fidelity digital solutions</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-[#020617] border border-white/5 overflow-hidden flex flex-col hover:border-blue-500/10 transition-colors"
              >
                <div className="overflow-hidden aspect-video relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-blue-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                     <motion.div 
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        className="p-4 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-full cursor-pointer hover:bg-white/20"
                     >
                       <ExternalLink className="w-6 h-6 text-white" />
                     </motion.div>
                  </div>
                </div>
                
                <div className="p-10 flex-1 flex flex-col">
                  <h3 className="text-xl font-black uppercase tracking-widest mb-6 group-hover:text-blue-400 transition-colors italic">{project.title}</h3>
                  <p className="text-gray-500 text-sm mb-8 flex-1 leading-relaxed font-light tracking-wide">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="px-4 py-1.5 bg-white/[0.02] text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 border border-white/5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <span className="text-xs font-bold uppercase tracking-[0.5em] text-blue-500 mb-6 block">Converge</span>
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-white">INITIATE CONTACT</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/[0.01] p-8 md:p-16 border border-white/5 shadow-2xl relative overflow-hidden backdrop-blur-3xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[120px] -z-10" />
            
            <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-600 block pl-1">Identity</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#020617] border-b border-white/10 px-0 py-4 focus:outline-none focus:border-blue-500 transition-all text-sm font-bold uppercase tracking-widest placeholder:text-gray-800"
                    placeholder="ENTER YOUR FULL NAME"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-600 block pl-1">Electronic Mail</label>
                  <input 
                    type="email" 
                    className="w-full bg-[#020617] border-b border-white/10 px-0 py-4 focus:outline-none focus:border-blue-500 transition-all text-sm font-bold uppercase tracking-widest placeholder:text-gray-800"
                    placeholder="EMAIL@ADDRESS.COM"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-600 block pl-1">Transmission Detail</label>
                <textarea 
                  rows={4}
                  className="w-full bg-[#020617] border-b border-white/10 px-0 py-4 focus:outline-none focus:border-blue-500 transition-all resize-none text-sm font-bold uppercase tracking-widest placeholder:text-gray-800"
                  placeholder="WRITE YOUR PROJECT MESSAGE HERE..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full bg-white text-black font-black uppercase tracking-[0.5em] py-8 text-[10px] hover:bg-blue-500 hover:text-white transition-all shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                Launch Transmission
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/923000000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="whatsapp-float group"
      >
        <Smartphone className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </a>

      // Footer
      <footer className="pt-60 pb-20 bg-[#020617] px-6 relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/5 blur-[100px] -z-10" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 lg:items-start">
            
            {/* Column 1: Brand */}
            <div className="space-y-10 group">
              <div className="relative inline-block">
                <div className="absolute -top-6 -left-2 w-3 h-3 bg-blue-500 rounded-full animate-pulse shadow-[0_0_15px_#3b82f6]" />
                <div className="bg-[#0a1128] p-4 border border-white/10 rounded-2xl shadow-2xl relative overflow-hidden">
                   <div className="text-3xl font-black tracking-tighter text-white italic">GM</div>
                   <div className="text-[6px] font-black uppercase tracking-[0.2em] text-gray-500 mt-1">Creative Design</div>
                </div>
              </div>
              
              <p className="text-gray-400 text-base leading-relaxed font-medium">
                We don't just build websites. We craft digital experiences that define brands and drive growth.
              </p>
              
              <div className="flex gap-4">
                {[
                  { icon: <Github className="w-4 h-4" />, key: 'github' },
                  { icon: <Linkedin className="w-4 h-4" />, key: 'linkedin' },
                  { icon: <Palette className="w-4 h-4" />, key: 'palette' },
                  { icon: <MessageSquare className="w-4 h-4" />, key: 'message' }
                ].map((item) => (
                  <div key={item.key} className="footer-social-icon cursor-pointer">
                    {item.icon}
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Explore */}
            <div className="footer-card mt-8 lg:mt-0">
               <div className="glow-icon-box">
                 <Menu className="w-6 h-6 text-blue-500" />
               </div>
               <h4 className="text-xl font-black uppercase tracking-[0.3em] text-white mb-10 pt-4 italic">Explore</h4>
               <ul className="space-y-6">
                 {["Home", "About", "Projects", "Contact"].map((item) => (
                   <li key={item} className="flex items-center group">
                     <span className="footer-bullet group-hover:scale-150 transition-transform" />
                     <a 
                       href={`#${item.toLowerCase()}`} 
                       onClick={(e) => handleNavClick(e, item.toLowerCase())}
                       className="text-sm font-black uppercase tracking-[0.2em] text-gray-500 hover:text-white transition-colors"
                     >
                       {item}
                     </a>
                   </li>
                 ))}
               </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="footer-card mt-8 lg:mt-0">
               <div className="glow-icon-box">
                 <Phone className="w-6 h-6 text-red-500/80" />
               </div>
               <h4 className="text-xl font-black uppercase tracking-[0.3em] text-white mb-10 pt-4 italic">Contact</h4>
               
               <div className="space-y-8">
                 <div className="flex items-start gap-4">
                   <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20">
                     <MapPin className="w-5 h-5 text-red-500/80" />
                   </div>
                   <div>
                     <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-600 block mb-1">Location</span>
                     <span className="text-sm font-black uppercase text-white leading-relaxed">
                       Afridi Chowk Millat<br/>Road Faisalabad
                     </span>
                   </div>
                 </div>

                 <div className="flex items-start gap-4">
                   <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                     <Mail className="w-5 h-5 text-blue-500" />
                   </div>
                   <div className="overflow-hidden">
                     <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-600 block mb-1">Email</span>
                     <a href="mailto:inffo.ghulammustafa@gmail.com" className="text-sm font-black uppercase text-white leading-relaxed break-all">
                       inffo.ghulammustafa@<br/>gmail.com
                     </a>
                   </div>
                 </div>
               </div>
            </div>

            {/* Column 4: Status */}
            <div className="footer-card mt-8 lg:mt-0">
               <div className="glow-icon-box">
                 <Clock className="w-6 h-6 text-green-500/80" />
               </div>
               <h4 className="text-xl font-black uppercase tracking-[0.3em] text-white mb-10 pt-4 italic">Status</h4>
               
               <div className="space-y-8">
                 <div className="flex items-center justify-between border-b border-white/5 pb-4">
                   <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Availability</span>
                   <span className="text-sm font-black uppercase text-green-500 tracking-widest">Open</span>
                 </div>
                 <div className="flex items-center justify-between border-b border-white/5 pb-4">
                   <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Response Time</span>
                   <span className="text-sm font-black uppercase text-white tracking-widest">&lt; 24h</span>
                 </div>
                 <div className="flex items-center justify-between">
                   <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Timezone</span>
                   <span className="text-sm font-black uppercase text-white tracking-widest">UTC+5</span>
                 </div>
               </div>
            </div>

          </div>

          <div className="mt-32 pt-12 border-t border-white/[0.03] flex flex-col items-center gap-6">
            <div className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-700">
               © {new Date().getFullYear()} - Digital Ecosystem Built by Ghulam Mustafa
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}


