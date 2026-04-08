/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { 
  Mail, 
  Github, 
  Linkedin, 
  ExternalLink, 
  ChevronRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  Share2,
  Twitter,
  Copy,
  Check
} from 'lucide-react';
import { PERSONAL_INFO, SKILLS, EXPERIENCE_HIGHLIGHTS, PROJECTS, WORK_HISTORY, CERTIFICATIONS } from './constants';

const SectionHeader = ({ number, title, className = "mb-12" }: { number: string; title: string; className?: string }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className={`flex items-baseline gap-4 ${className}`}
  >
    <span className="font-mono text-sm opacity-40">{number}</span>
    <h2 className="font-serif text-4xl md:text-5xl italic">{title}</h2>
  </motion.div>
);

const SkillCard = ({ name, icon: Icon }: { name: string; icon: any; [key: string]: any }) => (
  <motion.div 
    whileHover={{ x: 5, backgroundColor: '#141414', color: '#f5f5f0' }}
    className="flex items-center gap-3 p-4 border border-[#141414]/10 rounded-xl transition-colors group bg-white"
  >
    <Icon size={18} className="opacity-60 group-hover:opacity-100" />
    <span className="text-sm font-medium">{name}</span>
  </motion.div>
);

const ProjectCard = ({ project }: { project: any; [key: string]: any }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = project.link || project.github;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    { 
      name: 'Email', 
      icon: Mail, 
      href: `mailto:?subject=Check out this project: ${project.title}&body=I thought you might be interested in this project: ${shareUrl}` 
    },
    { 
      name: 'Twitter', 
      icon: Twitter, 
      href: `https://twitter.com/intent/tweet?text=Check out this project: ${project.title}&url=${shareUrl}` 
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    },
    exit: { 
      opacity: 0, 
      scale: 0.9,
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.div 
      layout
      variants={cardVariants}
      className="group bg-white border border-[#141414]/5 rounded-[2.5rem] overflow-hidden flex flex-col h-full hover:shadow-2xl hover:shadow-[#141414]/5 transition-all duration-500"
    >
      <div className="aspect-video bg-[#141414]/5 relative overflow-hidden">
        <motion.img 
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          onLoad={() => setIsLoaded(true)}
          src={project.image} 
          alt={project.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-[#141414]/10 border-t-[#141414] rounded-full animate-spin" />
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-[#141414]/20 backdrop-blur-[2px]">
        </div>
        <div className="absolute top-6 left-6 flex gap-2">
          {project.tags.map((tag: string, j: number) => (
            <span key={j} className="px-3 py-1 bg-white/80 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider rounded-full border border-[#141414]/5">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="p-10 flex flex-col flex-grow">
        <h3 className="font-serif text-3xl italic mb-4">{project.title}</h3>
        <p className="text-sm opacity-60 leading-relaxed mb-8">
          {project.description}
        </p>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-8 space-y-6"
            >
              <div className="pt-6 border-t border-[#141414]/5">
                <h4 className="font-mono text-[10px] uppercase tracking-widest opacity-40 mb-3">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag: string, j: number) => (
                    <span key={j} className="px-2 py-1 bg-[#141414]/5 text-[10px] font-mono uppercase tracking-wider rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-widest opacity-40 mb-3">Challenges</h4>
                <p className="text-sm opacity-80 leading-relaxed">{project.challenges}</p>
              </div>
              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-widest opacity-40 mb-3">Solutions</h4>
                <p className="text-sm opacity-80 leading-relaxed">{project.solutions}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="mt-auto flex items-center justify-between pt-8 border-t border-[#141414]/5">
          <div className="flex gap-6">
            {project.link ? (
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest hover:text-[#141414] text-[#141414]/60 transition-colors"
              >
                Live Demo <ExternalLink size={12} />
              </a>
            ) : (
              <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#141414]/30 cursor-not-allowed">
                Demo Not Available
              </span>
            )}
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest hover:text-[#141414] text-[#141414]/60 transition-colors"
            >
              Source <Github size={12} />
            </a>
            
            <div className="relative">
              <button 
                onClick={() => setShowShare(!showShare)}
                className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest hover:text-[#141414] text-[#141414]/60 transition-colors"
              >
                Share <Share2 size={12} />
              </button>
              
              <AnimatePresence>
                {showShare && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowShare(false)} 
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute bottom-full left-0 mb-4 w-48 bg-white border border-[#141414]/10 rounded-2xl shadow-xl z-50 overflow-hidden"
                    >
                      <div className="p-2 space-y-1">
                        {shareOptions.map((option) => (
                          <a
                            key={option.name}
                            href={option.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-[#141414]/60 hover:text-[#141414] hover:bg-[#141414]/5 rounded-xl transition-all"
                            onClick={() => setShowShare(false)}
                          >
                            <option.icon size={14} />
                            {option.name}
                          </a>
                        ))}
                        <button
                          onClick={handleCopy}
                          className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-[#141414]/60 hover:text-[#141414] hover:bg-[#141414]/5 rounded-xl transition-all"
                        >
                          {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                          {copied ? 'Copied!' : 'Copy Link'}
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest hover:text-[#141414] text-[#141414]/60 transition-colors"
          >
            {isExpanded ? 'Less' : 'Details'} {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const TimelineItem = ({ item, index }: { item: any; index: number; [key: string]: any }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="relative pl-8 pb-12 border-l border-[#141414]/10 last:pb-0"
  >
    <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-[#141414]" />
    <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 mb-2 block">{item.period}</span>
    <h3 className="text-xl font-medium mb-1">{item.role}</h3>
    <h4 className="font-serif italic text-lg opacity-60 mb-4">{item.company}</h4>
    <p className="text-sm opacity-70 leading-relaxed mb-4">{item.description}</p>
    <ul className="space-y-2">
      {item.achievements.map((achievement: string, i: number) => (
        <li key={i} className="flex items-start gap-2 text-xs opacity-50">
          <ChevronRight size={12} className="mt-1 flex-shrink-0" />
          <span>{achievement}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

const CertificationCard = ({ cert }: { cert: any; [key: string]: any }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 }
    }}
    className="p-6 bg-white border border-[#141414]/5 rounded-2xl hover:shadow-xl hover:shadow-[#141414]/5 transition-all group flex flex-col h-full"
  >
    {cert.image ? (
      <div className="w-full aspect-[4/3] mb-4 rounded-lg overflow-hidden bg-[#141414]/5">
        <img 
          src={cert.image} 
          alt={cert.title} 
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-110"
        />
      </div>
    ) : (
      <div className="w-10 h-10 rounded-full bg-[#141414]/5 flex items-center justify-center mb-4 group-hover:bg-[#141414] group-hover:text-white transition-colors">
        <cert.icon size={18} />
      </div>
    )}
    <h3 className="font-medium text-sm mb-1 leading-tight">{cert.title}</h3>
    <p className="text-[10px] font-mono uppercase tracking-wider opacity-40 mb-2">{cert.issuer}</p>
    <div className="mt-auto">
      <span className="text-[10px] opacity-30">{cert.date}</span>
    </div>
  </motion.div>
);

export default function App() {
  const containerRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('All');
  
  const allTags = ['All', ...Array.from(new Set(PROJECTS.flatMap(p => p.tags)))];
  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.tags.includes(activeFilter));

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen font-sans selection:bg-[#141414] selection:text-[#f5f5f0]">
      {/* Scroll Progress */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#141414] z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-8 flex justify-between items-center mix-blend-difference text-white">
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-mono text-xs tracking-[0.3em] uppercase"
        >
          Romel B. Montiagodo
        </motion.span>
        <div className="flex gap-6 md:gap-12">
          {['about', 'skills', 'projects', 'contact'].map((item) => (
            <a 
              key={item}
              href={`#${item}`} 
              className="font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase hover:opacity-50 transition-opacity"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[110vh] flex flex-col justify-center px-6 md:px-24 overflow-hidden bg-[#141414] text-[#f5f5f0]">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10"
        >
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-mono text-xs tracking-[0.5em] uppercase opacity-40 mb-8 block"
          >
            Senior Professional & Developer
          </motion.span>
          <h1 className="font-serif text-[15vw] md:text-[12vw] leading-[0.8] italic mb-12 tracking-tighter">
            Romel B.<br />
            <span className="ml-[10vw]">Montiagodo</span>
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mt-12">
            {PERSONAL_INFO.roles.map((role, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="p-8 border border-white/10 rounded-[2rem] bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-[#141414] transition-all duration-500">
                  <role.icon size={20} />
                </div>
                <h3 className="text-xl font-medium mb-3">{role.title}</h3>
                <p className="text-sm opacity-50 leading-relaxed font-light">{role.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Abstract Background Elements */}
        <div className="absolute top-1/4 -right-20 w-[40vw] h-[40vw] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 -left-20 w-[30vw] h-[30vw] bg-white/5 rounded-full blur-[100px] pointer-events-none" />
      </section>

      {/* Marquee Section */}
      <div className="marquee-container">
        <div className="marquee-content">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-12 px-6">
              <span className="font-serif text-4xl italic px-4">Customer Support</span>
              <span className="w-2 h-2 rounded-full bg-[#141414]/20" />
              <span className="font-serif text-4xl italic px-4">Quality Assurance</span>
              <span className="w-2 h-2 rounded-full bg-[#141414]/20" />
              <span className="font-serif text-4xl italic px-4">Full-stack Development</span>
              <span className="w-2 h-2 rounded-full bg-[#141414]/20" />
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="py-40 px-6 md:px-24 bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader number="01" title="The Narrative" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
            <div className="lg:col-span-7 space-y-20">
              <div className="space-y-12">
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-5xl font-light leading-[1.1] text-[#141414] tracking-tight"
                >
                  {PERSONAL_INFO.bio}
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="flex gap-6"
                >
                  <button className="group px-10 py-5 bg-[#141414] text-[#f5f5f0] rounded-full font-medium flex items-center gap-3 hover:scale-105 transition-all duration-300">
                    Download Resume <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </motion.div>
              </div>

              {/* Work History Timeline */}
              <div className="space-y-12">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-30">Professional Journey</h3>
                <div className="space-y-0">
                  {WORK_HISTORY.map((item, i) => (
                    <TimelineItem key={i} item={item} index={i} />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-20">
              {/* Experience Highlights */}
              <div className="grid grid-cols-1 gap-4">
                {EXPERIENCE_HIGHLIGHTS.map((exp, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bento-item"
                  >
                    <span className="font-serif text-6xl italic block mb-4">{exp.metric}</span>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4 opacity-40">{exp.label}</h4>
                    <p className="text-sm opacity-70 leading-relaxed">{exp.description}</p>
                  </motion.div>
                ))}
              </div>

              {/* Certifications & Badges */}
              <div className="space-y-12">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-30">Certifications & Badges</h3>
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{
                    visible: {
                      transition: {
                        staggerChildren: 0.1
                      }
                    }
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {CERTIFICATIONS.map((cert, i) => (
                    <CertificationCard key={i} cert={cert} />
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-40 px-6 md:px-24 bg-white rounded-[4rem] relative z-10 shadow-2xl shadow-[#141414]/5">
        <div className="max-w-7xl mx-auto">
          <SectionHeader number="02" title="Core Expertise" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            {[
              { title: "Operations & Leadership", skills: SKILLS.operations },
              { title: "Technical & Risk", skills: SKILLS.technical_risk },
              { title: "Web Development", skills: SKILLS.development },
              { title: "Design & Marketing", skills: SKILLS.design }
            ].map((group, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <h3 className="font-mono text-[10px] uppercase tracking-[0.4em] mb-10 opacity-30">{group.title}</h3>
                <div className="space-y-4">
                  {group.skills.map((skill, i) => <SkillCard key={i} {...skill} />)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-40 px-6 md:px-24 bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
            <SectionHeader 
              number="03" 
              title={`Selected Works (${filteredProjects.length} ${filteredProjects.length === 1 ? 'Project' : 'Projects'})`} 
              className="mb-0"
            />
            
            <div className="flex flex-wrap gap-3">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setActiveFilter(tag)}
                  className={`px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest transition-all duration-300 ${
                    activeFilter === tag 
                      ? 'bg-[#141414] text-white shadow-lg shadow-[#141414]/20' 
                      : 'bg-white/50 text-[#141414]/40 hover:bg-white hover:text-[#141414] border border-[#141414]/5'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
          
          <motion.div 
            layout
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 px-6 md:px-24 bg-[#141414] text-[#f5f5f0] rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader number="04" title="Connection" />
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-6xl md:text-[8vw] leading-[0.9] italic mb-20 tracking-tighter"
            >
              Let's craft something<br />exceptional together.
            </motion.h2>
            
            <div className="flex flex-wrap justify-center gap-12 md:gap-24">
              {[
                { label: 'Email', icon: Mail, href: `mailto:${PERSONAL_INFO.social.email}` },
                { label: 'LinkedIn', icon: Linkedin, href: PERSONAL_INFO.social.linkedin },
                { label: 'GitHub', icon: Github, href: PERSONAL_INFO.social.github }
              ].map((social, i) => (
                <motion.a 
                  key={i}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex flex-col items-center gap-6"
                >
                  <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#141414] transition-all duration-700 ease-out group-hover:scale-110">
                    <social.icon size={36} />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.5em] opacity-40 group-hover:opacity-100 transition-opacity">{social.label}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 md:px-24 bg-[#141414] text-[#f5f5f0] border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.5em] opacity-30">
              © 2026 Romel B. Montiagodo
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.5em] opacity-30">
              Manila, Philippines
            </span>
          </div>
          <div className="flex gap-12">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-mono text-[10px] uppercase tracking-[0.5em] opacity-30 hover:opacity-100 transition-opacity flex items-center gap-2"
            >
              Back to top <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
