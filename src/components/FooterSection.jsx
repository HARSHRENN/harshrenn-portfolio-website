import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

const ProjectCard = ({ title, category, index, color, image, tech, description, aspectClass = "aspect-[4/3]", github = "#", demo = "#" }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) / rect.width);
    mouseY.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.8, rotateX: -20 }}
      whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.15, type: "spring" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className={`relative w-full ${aspectClass} cursor-pointer`}
    >
      <motion.div
        className="absolute inset-0 rounded-3xl overflow-hidden"
        style={{
          transform: "translateZ(50px)",
          boxShadow: isHovered
            ? `0 30px 60px -12px ${color}40, 0 18px 36px -18px ${color}60`
            : `0 20px 40px -12px ${color}30`,
        }}
        animate={{
          boxShadow: isHovered
            ? `0 40px 80px -12px ${color}50, 0 24px 48px -18px ${color}70`
            : `0 20px 40px -12px ${color}30`,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Background Image/Gradient */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${color}20 0%, ${color}60 100%)`, // Fallback
          }}
          animate={{
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.6 }}
        >
          {image && (
            <>
              <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 transition-all duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
            </>
          )}

          {/* Number Placeholder (only if no image, or as an accent) */}
          {!image && (
            <div className="absolute inset-0 flex items-center justify-center text-white/10 text-9xl font-black">
              {index + 1}
            </div>
          )}
        </motion.div>

        {/* Grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            opacity: 0.3,
          }}
        />

        {/* Glass effect overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-white/5 to-black/60 backdrop-blur-[2px]"
          animate={{
            opacity: isHovered ? 0.8 : 0.4,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Content Layer */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between" style={{ transform: "translateZ(75px)" }}>
          {/* Top Section - Tech Stack */}
          <motion.div
            initial={{ y: 0, opacity: 1 }}
            className="flex gap-2 flex-wrap"
          >
            {tech.map((t, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full text-[10px] font-bold backdrop-blur-md border"
                style={{
                  background: `${color}40`,
                  borderColor: `${color}60`,
                  color: '#ffffff',
                }}
              >
                {t}
              </span>
            ))}
          </motion.div>

          {/* Bottom Section - Project Info */}
          <div>
            <div className="mb-4">
              <p className="text-[10px] text-white/60 mb-1 tracking-[0.3em] uppercase font-semibold">
                {category}
              </p>
              <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                {title}
              </h3>
              <motion.p
                initial={{ opacity: 0.8, height: 'auto' }}
                className="text-xs text-white/80 leading-relaxed overflow-hidden line-clamp-2"
              >
                {description}
              </motion.p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <motion.a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs relative overflow-hidden group shadow-lg"
                style={{
                  background: `${color}`,
                  color: '#000000',
                }}
                initial={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </span>
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>

              <motion.a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs backdrop-blur-md border shadow-lg group"
                style={{
                  borderColor: `${color}40`,
                  background: `${color}10`,
                  color: '#ffffff',
                }}
                initial={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05, background: `${color}20` }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576" />
                  </svg>
                  GitHub
                </span>
              </motion.a>
            </div>
          </div>
        </div>

        {/* Holographic shine effect */}
        <motion.div
          className="absolute inset-0 opacity-0 pointer-events-none"
          style={{
            background: 'linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.3) 50%, transparent 80%)',
          }}
          animate={{
            opacity: isHovered ? [0, 1, 0] : 0,
            x: isHovered ? ['-100%', '200%'] : '-100%',
          }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'carousel'

  const projects = [
    {
      title: '🍽️ Eaters – Food Ordering Platform',
      category: 'Website',
      color: '#EC4899',
      tech: ['React.js', 'Firebase', 'Node.js'],
      description: 'Eaters is a scalable multi-vendor food ordering platform featuring a cloud-based real-time database for managing users, restaurants, menus, and orders.',
      image: '/eaters_ui.png',
      github: 'https://github.com/HARSHRENN/Eaters',
      demo: 'https://easypurchase.vercel.app'
    },
    {
      title: '📱Employee Management App',
      category: 'Mobile App - flutter ',
      color: '#8B5CF6',
      tech: ['Dart', 'Flutter', 'Firebase'],
      description: 'A comprehensive management solution for tracking employee performance and attendance.',
      image: '/employee_ui.png',
      github: 'https://github.com/HARSHRENN/troves',
    },
    {
      title: '☕️ Coffee Shop Website',
      category: 'Website',
      color: '#EAB308',
      tech: ['Next.js, React.js', 'Tailwind CSS', 'Framer Motion'],
      description: 'Interactive particle physics simulation with real-time rendering and fluid dynamics.',
      image: '/coffee_screenshot.png',
      github: 'https://github.com/HARSHRENN/CoffeeeShoppp-website',
      demo: 'https://coffeee-shoppp-website.vercel.app'
    },
  ];

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <div id="projects" ref={containerRef} className="relative w-full bg-black min-h-screen py-20 px-6 md:px-12 overflow-hidden">
      {/* Animated 3D Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating orbs */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl"
            style={{
              width: `${200 + i * 50}px`,
              height: `${200 + i * 50}px`,
              background: `radial-gradient(circle, ${projects[i % projects.length].color}30 0%, transparent 70%)`,
              left: `${20 + i * 15}%`,
              top: `${10 + i * 20}%`,
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        {/* Header with view toggle */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
        >
          <div>
            <motion.div
              className="inline-flex items-center gap-3 mb-6 px-5 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md"
              whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.4)' }}
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-white/80 tracking-wider uppercase font-medium">Available for work</span>
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter leading-none" style={{ fontFamily: "'Inter', sans-serif" }}>
              My Work & Projects
            </h2>

            <div className="flex items-center gap-6">
              <motion.div
                className="h-1.5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500"
                initial={{ width: 0 }}
                animate={{ width: 120 }}
                transition={{ duration: 1, delay: 0.5 }}
              />
              <span className="text-3xl font-light text-gray-500">2024-25</span>
            </div>
          </div>

          {/* View Mode Toggle */}
          <motion.div
            className="flex gap-2 p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            {['grid', 'carousel'].map((mode) => (
              <motion.button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-6 py-2 rounded-full text-sm font-medium capitalize transition-colors ${viewMode === mode ? 'text-black' : 'text-white/60'
                  }`}
                animate={{
                  background: viewMode === mode
                    ? 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)'
                    : 'transparent',
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {mode}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Projects Display */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Project 1 - Main Feature */}
            <div className="md:col-span-12 lg:col-span-7">
              <ProjectCard {...projects[0]} index={0} aspectClass="aspect-[4/3] lg:aspect-[1/1]" />
            </div>

            {/* Project 2 - Supporting Feature */}
            <div className="md:col-span-12 lg:col-span-5">
              <ProjectCard {...projects[1]} index={1} aspectClass="aspect-[4/3] lg:aspect-[1/1]" />
            </div>

            {/* Project 3 - Cinematic Wide Feature */}
            <div className="md:col-span-12">
              <ProjectCard {...projects[2]} index={2} aspectClass="aspect-[4/3] lg:aspect-[21/9]" />
            </div>
          </div>
        ) : (
          <div className="relative h-[600px] flex items-center">
            <div className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide px-4">
              {projects.map((project, index) => (
                <div key={index} className="snap-center shrink-0 w-[85vw] md:w-[600px]">
                  <ProjectCard {...project} index={index} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Technologies / Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 space-y-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h3 className="text-4xl md:text-5xl font-black font-['Syncopate'] uppercase tracking-tighter text-white mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white">Technology</span> I Deal With
              </h3>
              <p className="text-gray-400 font-['Plus_Jakarta_Sans'] max-w-xl">
                A comprehensive suite of tools and technologies I use to build scalable, high-performance digital solutions.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold text-gray-500 tracking-widest">Tech Stack</span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold text-gray-500 tracking-widest">2024-25</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Programming & Web',
                skills: [
                  { name: 'JavaScript', icon: 'JS' },
                  { name: 'Python', icon: 'PY' },
                  { name: 'React.js', icon: '⚛️' },
                  { name: 'Next.js', icon: '▲' },
                  { name: 'HTML5/CSS3', icon: '🌐' },
                  { name: 'Tailwind CSS', icon: '🎨' },
                ]
              },
              {
                title: 'Backend & Databases',
                skills: [
                  { name: 'Node.js', icon: '🟢' },
                  { name: 'Express.js', icon: '🚂' },
                  { name: 'RESTful APIs', icon: '🔌' },
                  { name: 'JWT', icon: '🔑' },
                  { name: 'Firebase', icon: '🔥' },
                  { name: 'MongoDB', icon: '🍃' },
                ]
              },
              {
                title: 'Mobile & UI/UX',
                skills: [
                  { name: 'Flutter', icon: '🐦' },
                  { name: 'React Native', icon: '📱' },
                  { name: 'Framer Motion', icon: '✨' },
                  { name: 'Responsive Design', icon: '🖥️' },
                  { name: 'Modern UI/UX', icon: '💎' },
                ]
              },
              {
                title: 'Tools & Platforms',
                skills: [
                  { name: 'Git & GitHub', icon: '🐙' },
                  { name: 'VS Code', icon: '💻' },
                  { name: 'Postman', icon: '🚀' },
                  { name: 'Vercel', icon: '▲' },
                  { name: 'Firebase Console', icon: '📊' },
                ]
              },
              {
                title: 'Business Analytics',
                skills: [
                  { name: 'Excel / Sheets', icon: '📈' },
                  { name: 'SQL', icon: '🗄️' },
                  { name: 'Power BI', icon: '📊' },
                  { name: 'Data Viz', icon: '📉' },
                ]
              }
            ].map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-xl hover:border-white/10 transition-colors group"
              >
                <h4 className="text-xs uppercase tracking-[0.2em] text-gray-500 font-black mb-8 border-l-2 border-white/20 pl-4">{category.title}</h4>
                <div className="grid grid-cols-2 gap-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="flex items-center gap-3 group/item">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-bold text-white group-hover/item:bg-white group-hover/item:text-black transition-all">
                        {skill.icon}
                      </div>
                      <span className="text-sm text-gray-400 group-hover/item:text-white transition-colors truncate">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Projects;