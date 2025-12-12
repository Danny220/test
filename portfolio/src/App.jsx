import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, Reorder } from 'framer-motion';
import {
  Terminal, User, Code, Briefcase, Trophy, GraduationCap,
  MessageSquare, Settings, Moon, Sun, Monitor, Cpu, Database,
  Wrench, ChevronDown, Award, MapPin, ExternalLink, Github, Linkedin, Mail, Phone,
  Play, Pause, X, CheckCircle, Loader2
} from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Text, TorusKnot, Icosahedron, Box, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// --- DATA ---

const INITIAL_SKILLS_DATA = {
  frontend: [
    { id: 'f1', name: 'React', rarity: 'gold' },
    { id: 'f2', name: 'Angular', rarity: 'gold' },
    { id: 'f3', name: 'TypeScript', rarity: 'gold' },
    { id: 'f4', name: 'JavaScript', rarity: 'silver' },
    { id: 'f5', name: 'HTML5', rarity: 'bronze' },
    { id: 'f6', name: 'CSS3', rarity: 'bronze' },
    { id: 'f7', name: 'SCSS', rarity: 'silver' },
    { id: 'f8', name: 'Tailwind CSS', rarity: 'silver' },
  ],
  backend: [
    { id: 'b1', name: 'Node.js', rarity: 'gold' },
    { id: 'b2', name: 'Express.js', rarity: 'silver' },
    { id: 'b3', name: 'C#', rarity: 'gold' },
    { id: 'b4', name: 'ASP.NET', rarity: 'gold' },
    { id: 'b5', name: 'EF Core', rarity: 'silver' },
    { id: 'b6', name: 'Java', rarity: 'bronze' },
    { id: 'b7', name: 'Python', rarity: 'bronze' },
    { id: 'b8', name: 'PHP', rarity: 'bronze' },
  ],
  databases: [
    { id: 'd1', name: 'PostgreSQL', rarity: 'gold' },
    { id: 'd2', name: 'SQL Server', rarity: 'silver' },
    { id: 'd3', name: 'MongoDB', rarity: 'silver' },
  ],
  tools: [
    { id: 't1', name: 'Git', rarity: 'gold' },
    { id: 't2', name: 'Docker', rarity: 'gold' },
    { id: 't3', name: 'GraphQL', rarity: 'silver' },
    { id: 't4', name: 'TFS', rarity: 'bronze' },
    { id: 't5', name: 'Zustand', rarity: 'silver' },
  ]
};

const EXPERIENCE_DATA = [
  {
    id: 1,
    role: 'Frontend Developer',
    company: 'BasicNet S.p.A.',
    location: 'Turin',
    period: 'Mar 2025 - Present',
    description: 'B2B/B2C e-commerce, Frontend architecture.',
    tech: ['Angular', 'TS', 'C#', 'EF Core', 'MongoDB', 'GraphQL'],
    type: 'current'
  },
  {
    id: 2,
    role: 'Full Stack Developer',
    company: 'VLC2 s.r.l.',
    location: 'Grugliasco',
    period: 'Oct 2023 - Present',
    description: 'IT Consultancy, complex business needs, client relationships.',
    tech: [],
    type: 'completed'
  },
  {
    id: 3,
    role: 'Full Stack Developer',
    company: 'HERMES REPLY',
    location: 'Turin',
    period: 'Oct 2023 - Mar 2025',
    description: 'Factory management apps for CNH, Lavazza, Ferrari.',
    tech: ['C#', 'ASP.NET', 'Angular', 'SQL'],
    type: 'completed'
  },
  {
    id: 4,
    role: 'Full Stack Developer',
    company: 'Dylog',
    location: 'Turin',
    period: 'May 2023 - Oct 2023',
    description: 'Core management app, Docker environment.',
    tech: ['C#', 'Angular', 'EF Core'],
    type: 'completed'
  },
  {
    id: 5,
    role: 'Internship',
    company: 'Dylog',
    location: 'Turin',
    period: 'Nov 2022 - May 2023',
    description: 'Foundational skills in C#, ASP.NET MVC, Angular.',
    tech: ['C#', 'ASP.NET MVC', 'Angular'],
    type: 'tutorial'
  }
];

// --- 3D COMPONENTS ---

const CyberCore = ({ isDark }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={2}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color={isDark ? "#22d3ee" : "#0284c7"}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
      <mesh scale={2.05}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color={isDark ? "#f472b6" : "#ec4899"}
          wireframe
          transparent
          opacity={0.1}
        />
      </mesh>
    </Float>
  );
};

const FloatingParticles = ({ count = 50, color = "#22d3ee" }) => {
    const points = useMemo(() => {
        const p = new Float32Array(count * 3);
        for(let i=0; i<count*3; i++) {
            p[i] = (Math.random() - 0.5) * 15;
        }
        return p;
    }, [count]);

    return (
        <points>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={points.length / 3}
                    array={points}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial size={0.05} color={color} transparent opacity={0.6} sizeAttenuation={true} />
        </points>
    )
}

// --- COMPONENTS ---

const HUD = ({ level, isDark, toggleTheme }) => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="fixed top-0 left-0 right-0 z-50 p-4 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-start pointer-events-auto">
        {/* Player Stats */}
        <div className={`
          backdrop-blur-md border p-3 rounded-lg flex items-center gap-4 shadow-[0_0_15px_rgba(34,211,238,0.2)] pixel-corners transition-colors duration-300
          ${isDark ? 'bg-game-panel border-game-primary/30' : 'bg-white/80 border-slate-300 shadow-md'}
        `}>
          <div className={`w-12 h-12 rounded flex items-center justify-center border transition-colors duration-300 ${isDark ? 'bg-game-primary/20 border-game-primary' : 'bg-blue-100 border-blue-500'}`}>
            <User className={`${isDark ? 'text-game-primary' : 'text-blue-600'}`} />
          </div>
          <div>
            <h2 className={`text-sm font-bold tracking-wider uppercase ${isDark ? 'text-game-primary' : 'text-slate-800'}`}>Daniele Manna</h2>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="text-game-accent">LVL {level}</span>
              <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-game-primary to-game-accent w-3/4 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>

        {/* System Controls */}
        <div className={`
          backdrop-blur-md border p-2 rounded-lg flex gap-2 pixel-corners transition-colors duration-300
          ${isDark ? 'bg-game-panel border-game-primary/30' : 'bg-white/80 border-slate-300 shadow-md'}
        `}>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded transition-colors ${isDark ? 'hover:bg-white/10 text-game-primary' : 'hover:bg-slate-200 text-blue-600'}`}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className={`w-px mx-1 ${isDark ? 'bg-white/10' : 'bg-slate-300'}`}></div>
          <button
             className={`p-2 rounded transition-colors ${isDark ? 'hover:bg-white/10 text-game-secondary' : 'hover:bg-slate-200 text-pink-600'}`}
             aria-label="Settings"
          >
            <Settings size={20} />
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

const Hero = ({ isDark }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
           <color attach="background" args={[isDark ? "#0f172a" : "#f1f5f9"]} />
           <ambientLight intensity={0.5} />
           <pointLight position={[10, 10, 10]} />
           <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
           <CyberCore isDark={isDark} />
           <FloatingParticles count={200} color={isDark ? "#22d3ee" : "#0ea5e9"} />
        </Canvas>
      </div>

      <div className="relative z-10 text-center px-4 pointer-events-none">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ y: y2 }}
          className="mb-6 pointer-events-auto"
        >
          <div className="inline-block border border-game-primary/50 bg-game-primary/10 px-4 py-1 rounded-full text-game-primary text-sm tracking-widest mb-4">
            SYSTEM ONLINE
          </div>
          <h1 className={`text-5xl md:text-7xl font-bold mb-2 tracking-tighter bg-clip-text text-transparent drop-shadow-lg
             ${isDark
               ? 'bg-gradient-to-r from-white via-slate-200 to-slate-400'
               : 'bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500'}
          `}>
            DANIELE MANNA
          </h1>
          <p className="text-xl md:text-2xl text-game-primary font-mono typing-effect">
            &lt;Full Stack Developer /&gt;
          </p>
        </motion.div>

        <motion.div
          style={{ y: y1 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="pointer-events-auto"
        >
          <div className={`
             flex items-center justify-center gap-2 mb-12 inline-block px-4 py-1 rounded-full backdrop-blur-sm border
             ${isDark ? 'text-slate-400 bg-black/30 border-white/5' : 'text-slate-600 bg-white/40 border-slate-200'}
          `}>
            <span className="w-2 h-2 rounded-full bg-game-accent animate-pulse"></span>
            <span>Level 3 Developer</span>
            <span className="mx-2">|</span>
            <MapPin size={16} />
            <span>Turin, Italy</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(34,211,238,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-lg font-bold text-lg tracking-widest uppercase transition-colors"
            onClick={() => {
              const el = document.getElementById('skills');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <div className="absolute inset-0 w-full h-full bg-game-primary/20 group-hover:bg-game-primary/30 transition-all border border-game-primary pixel-corners"></div>
            <span className="relative z-10 flex items-center gap-2 text-game-primary group-hover:text-white">
              <Play fill="currentColor" size={16} />
              Press Start
            </span>
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 text-slate-500 z-10"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const SkillCard = ({ skill }) => {
  const rarityColors = {
    gold: 'border-yellow-500/50 bg-yellow-500/10 text-yellow-200 dark:text-yellow-200 text-yellow-700 shadow-[0_0_10px_rgba(234,179,8,0.2)]',
    silver: 'border-slate-400/50 bg-slate-400/10 text-slate-200 dark:text-slate-200 text-slate-700 shadow-[0_0_10px_rgba(148,163,184,0.2)]',
    bronze: 'border-orange-700/50 bg-orange-700/10 text-orange-200 dark:text-orange-200 text-orange-800 shadow-[0_0_10px_rgba(194,65,12,0.2)]',
  };

  return (
    <Reorder.Item
      value={skill}
      id={skill.id}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      whileDrag={{ scale: 1.1, boxShadow: "0 0 20px rgba(34,211,238,0.5)", cursor: "grabbing" }}
      className={`p-3 rounded border backdrop-blur-sm cursor-grab active:cursor-grabbing flex flex-col items-center justify-center gap-2 h-[100px] select-none touch-none ${rarityColors[skill.rarity] || rarityColors.silver}`}
    >
      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold pointer-events-none">
        {skill.name.substring(0, 2).toUpperCase()}
      </div>
      <span className="text-xs font-mono text-center pointer-events-none">{skill.name}</span>
    </Reorder.Item>
  );
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('frontend');
  const [skills, setSkills] = useState(INITIAL_SKILLS_DATA);

  return (
    <section id="skills" className="py-20 px-4 relative z-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Briefcase className="text-game-secondary" size={32} />
          <h2 className="text-3xl font-bold font-mono dark:text-white text-slate-800">INVENTORY <span className="text-slate-500 text-lg">// Skills</span></h2>
        </div>

        <div className="bg-game-panel dark:bg-game-panel bg-white/10 dark:border-white/10 border-slate-300/50 border rounded-xl overflow-hidden shadow-2xl backdrop-blur-sm">
          {/* Inventory Tabs */}
          <div className="flex border-b dark:border-white/10 border-slate-200 overflow-x-auto">
            {Object.keys(skills).map(key => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-4 font-mono text-sm uppercase tracking-wider transition-colors border-r dark:border-white/10 border-slate-200 flex items-center gap-2 min-w-max
                  ${activeTab === key
                    ? 'bg-game-primary/20 text-game-primary font-bold'
                    : 'text-slate-400 hover:bg-white/5'}
                `}
              >
                {key === 'frontend' && <Monitor size={16} />}
                {key === 'backend' && <Cpu size={16} />}
                {key === 'databases' && <Database size={16} />}
                {key === 'tools' && <Wrench size={16} />}
                {key}
              </button>
            ))}
          </div>

          {/* Grid Area */}
          <div className="p-8 min-h-[400px] dark:bg-black/40 bg-slate-50/50 relative">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

            <Reorder.Group
              as="div"
              axis="y"
              values={skills[activeTab]}
              onReorder={(newOrder) => setSkills({...skills, [activeTab]: newOrder})}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 relative z-10"
            >
              {skills[activeTab].map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}

              {/* Empty Slots Filler */}
              {Array.from({ length: Math.max(0, 12 - skills[activeTab].length) }).map((_, i) => (
                <div key={`empty-${i}`} className="border dark:border-white/5 border-slate-300 dark:bg-white/5 bg-slate-200/50 rounded h-[100px] flex items-center justify-center opacity-30">
                  <div className="w-2 h-2 rounded-full dark:bg-white/20 bg-slate-400"></div>
                </div>
              ))}
            </Reorder.Group>
          </div>

          <div className="dark:bg-black/60 bg-slate-200/60 p-2 text-xs font-mono text-center text-slate-500 border-t dark:border-white/10 border-slate-300">
            DRAG ITEMS TO SORT
          </div>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 relative scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <Terminal className="text-game-accent" size={32} />
          <h2 className="text-3xl font-bold font-mono dark:text-white text-slate-800">QUEST LOG <span className="text-slate-500 text-lg">// Experience</span></h2>
        </div>

        <div className="relative border-l-2 border-game-primary/30 ml-3 md:ml-6 space-y-12">
          {EXPERIENCE_DATA.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Node */}
              <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2
                ${job.type === 'current' ? 'bg-game-primary border-game-primary shadow-[0_0_10px_#22d3ee] animate-pulse' :
                  job.type === 'completed' ? 'bg-game-dark border-game-primary' : 'bg-slate-700 border-slate-500'}
              `}></div>

              <div className={`p-6 rounded-lg border backdrop-blur-sm transition-all hover:translate-x-2
                ${job.type === 'current' ? 'bg-game-primary/5 border-game-primary/50 shadow-[0_0_20px_rgba(34,211,238,0.1)]' : 'dark:bg-game-panel bg-white/60 dark:border-white/10 border-slate-200 hover:border-slate-400'}
              `}>
                <div className="flex flex-col md:flex-row justify-between md:items-start gap-2 mb-4">
                  <div>
                    <h3 className={`text-xl font-bold ${job.type === 'current' ? 'text-game-primary' : 'dark:text-slate-200 text-slate-800'}`}>
                      {job.role}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                      <span className="font-semibold">{job.company}</span>
                      <span>•</span>
                      <span>{job.location}</span>
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-slate-500 whitespace-nowrap">
                    {job.period}
                  </div>
                </div>

                <p className="dark:text-slate-300 text-slate-600 mb-4 leading-relaxed">
                  <span className="text-game-secondary font-mono text-xs mr-2">&gt; MISSION:</span>
                  {job.description}
                </p>

                {job.tech.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <div className="text-xs text-slate-500 mb-2 font-mono uppercase">Loot / Skills Gained:</div>
                    <div className="flex flex-wrap gap-2">
                      {job.tech.map(t => (
                        <span key={t} className="px-2 py-1 text-xs rounded dark:bg-game-dark bg-slate-200 border dark:border-white/20 border-slate-300 dark:text-game-accent text-slate-700 font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {job.type === 'current' && (
                  <div className="absolute top-2 right-2 text-xs font-bold text-game-primary px-2 py-1 bg-game-primary/10 rounded animate-pulse">
                    ACTIVE QUEST
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="perspective-1000 w-full h-[400px] cursor-pointer group"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        className="w-full h-full relative preserve-3d"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front Face */}
        <div className="absolute inset-0 backface-hidden dark:bg-game-panel bg-white border border-game-primary/30 rounded-xl overflow-hidden shadow-xl">
          <div className="h-1/2 bg-gradient-to-br from-game-primary/20 to-purple-900/40 flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
             <Trophy size={64} className="text-game-primary drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]" />
          </div>
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-2 dark:text-white text-slate-800">I Know What We'll Do Today</h3>
            <p className="text-slate-400 text-sm mb-4">
              A democratic social planning app for organizing friend outings.
            </p>
            <div className="flex gap-2 mt-auto">
               <span className="px-2 py-1 rounded bg-slate-200 dark:bg-white/10 text-xs dark:text-white text-slate-700">Voting System</span>
               <span className="px-2 py-1 rounded bg-slate-200 dark:bg-white/10 text-xs dark:text-white text-slate-700">Real-time</span>
            </div>

            <div className="absolute bottom-4 right-4 text-slate-500 text-xs animate-bounce">
              Hover for Specs
            </div>
          </div>
        </div>

        {/* Back Face */}
        <div
          className="absolute inset-0 backface-hidden dark:bg-game-dark bg-slate-900 border border-game-secondary/50 rounded-xl p-6 flex flex-col justify-between shadow-[0_0_30px_rgba(244,114,182,0.2)]"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <div>
            <h3 className="text-xl font-bold text-game-secondary mb-4 flex items-center gap-2">
              <Code size={20} />
              Tech Stack
            </h3>
            <ul className="space-y-2 text-sm text-slate-300 font-mono">
              <li className="flex justify-between border-b border-white/10 pb-1">
                <span>Frontend</span>
                <span className="text-game-primary">React + Tailwind</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-1">
                <span>State</span>
                <span className="text-game-primary">Zustand</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-1">
                <span>Backend</span>
                <span className="text-game-primary">Node.js + Express</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-1">
                <span>Database</span>
                <span className="text-game-primary">PostgreSQL</span>
              </li>
            </ul>
          </div>

          <div className="flex gap-4">
            <a href="#" className="flex-1 py-2 bg-game-primary text-black font-bold text-center rounded hover:bg-white transition-colors flex items-center justify-center gap-2">
              <ExternalLink size={16} /> Demo
            </a>
            <a href="#" className="flex-1 py-2 border border-white/20 hover:bg-white/10 rounded transition-colors flex items-center justify-center gap-2 text-white">
              <Github size={16} /> Code
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 dark:bg-black/20 bg-slate-100 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
         <div className="flex items-center gap-4 mb-12">
            <Trophy className="text-yellow-500" size={32} />
            <h2 className="text-3xl font-bold font-mono dark:text-white text-slate-800">TROPHY ROOM <span className="text-slate-500 text-lg">// Projects</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard />
            {/* Placeholder for future projects */}
            <div className="border-2 border-dashed dark:border-white/10 border-slate-300 rounded-xl flex flex-col items-center justify-center min-h-[400px] text-slate-500">
               <div className="mb-2 text-4xl font-mono opacity-50">?</div>
               <div>LOCKED</div>
               <div className="text-xs">More quests needed</div>
            </div>
            <div className="border-2 border-dashed dark:border-white/10 border-slate-300 rounded-xl flex flex-col items-center justify-center min-h-[400px] text-slate-500">
               <div className="mb-2 text-4xl font-mono opacity-50">?</div>
               <div>LOCKED</div>
            </div>
          </div>
      </div>
    </section>
  )
}

const Stats = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="dark:bg-game-panel bg-white border dark:border-white/10 border-slate-200 rounded-xl p-8 relative overflow-hidden shadow-lg">
           <div className="absolute top-0 right-0 p-4 opacity-10">
              <GraduationCap size={120} />
           </div>

           <h2 className="text-2xl font-bold font-mono mb-8 flex items-center gap-3 dark:text-white text-slate-800">
             <div className="w-3 h-8 bg-game-accent"></div>
             PLAYER STATS & CERTIFICATIONS
           </h2>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-game-primary font-bold mb-4 uppercase tracking-wider text-sm">Education</h3>
                <div className="relative pl-6 border-l border-white/20 pb-6">
                  <div className="absolute -left-1.5 top-0 w-3 h-3 bg-white rounded-full"></div>
                  <div className="font-bold text-lg dark:text-white text-slate-800">ITIS Ettore Majorana</div>
                  <div className="text-slate-400">IT Diploma</div>
                  <div className="text-xs text-slate-500 font-mono mt-1">2022</div>
                </div>
              </div>

              <div>
                <h3 className="text-game-primary font-bold mb-4 uppercase tracking-wider text-sm">Languages</h3>
                <div className="space-y-4 dark:text-slate-300 text-slate-600">
                  <div className="flex justify-between items-center">
                    <span>Italian (Native)</span>
                    <div className="flex gap-1"><div className="w-4 h-2 bg-green-500"></div><div className="w-4 h-2 bg-green-500"></div><div className="w-4 h-2 bg-green-500"></div><div className="w-4 h-2 bg-green-500"></div></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Hungarian (Native)</span>
                    <div className="flex gap-1"><div className="w-4 h-2 bg-green-500"></div><div className="w-4 h-2 bg-green-500"></div><div className="w-4 h-2 bg-green-500"></div><div className="w-4 h-2 bg-green-500"></div></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>English (Professional)</span>
                    <div className="flex gap-1"><div className="w-4 h-2 bg-green-500"></div><div className="w-4 h-2 bg-green-500"></div><div className="w-4 h-2 bg-green-500"></div><div className="w-4 h-2 bg-slate-700"></div></div>
                  </div>
                </div>
              </div>
           </div>

           <div className="mt-8 pt-8 border-t border-white/10">
              <h3 className="text-game-primary font-bold mb-4 uppercase tracking-wider text-sm">Certifications</h3>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/5 border border-white/10 px-4 py-2 rounded flex items-center gap-2 dark:text-slate-300 text-slate-600">
                   <Award size={16} className="text-yellow-500" />
                   Java Fullstack Development with React
                </div>
                <div className="bg-white/5 border border-white/10 px-4 py-2 rounded flex items-center gap-2 dark:text-slate-300 text-slate-600">
                   <Award size={16} className="text-blue-500" />
                   Cisco IT Essentials
                </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  )
}

const Contact = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => setStatus(''), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-4 mb-20 scroll-mt-20">
      <div className="max-w-2xl mx-auto">
        <div className="bg-black border border-green-500/30 rounded-lg overflow-hidden shadow-[0_0_20px_rgba(34,197,94,0.1)] font-mono">
           {/* Terminal Header */}
           <div className="bg-white/10 p-2 flex items-center gap-2 border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <div className="ml-auto text-xs text-slate-400">chat_log.exe</div>
           </div>

           <div className="p-6 space-y-4 text-sm md:text-base">
              <div className="text-green-500">
                <span className="mr-2">➜</span>
                <span>System: Channel open. Start transmission.</span>
              </div>

              <div className="pl-6 border-l-2 border-white/10 space-y-2">
                <div className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                  <Mail size={16} />
                  <a href="mailto:danielemanna02@gmail.com">danielemanna02@gmail.com</a>
                </div>
                <div className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                  <Phone size={16} />
                  <span>+39 334 160 9873</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                  <Github size={16} />
                  <a href="https://github.com/Danny220" target="_blank" rel="noopener noreferrer">github.com/Danny220</a>
                </div>
                <div className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                  <Linkedin size={16} />
                  <a href="https://linkedin.com/in/daniele-manna" target="_blank" rel="noopener noreferrer">linkedin.com/in/daniele-manna</a>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-dashed border-white/20">
                 <div className="text-slate-500 mb-2">// Send a direct message:</div>
                 <form className="space-y-3" onSubmit={handleSubmit}>
                    <input required type="text" placeholder="Subject" className="w-full bg-transparent border-b border-white/20 p-2 outline-none focus:border-green-500 transition-colors text-white" />
                    <textarea required placeholder="Message..." className="w-full bg-transparent border-b border-white/20 p-2 outline-none focus:border-green-500 transition-colors h-24 resize-none text-white"></textarea>
                    <button
                       disabled={status === 'sending' || status === 'sent'}
                       className={`
                         w-full border px-6 py-2 rounded uppercase tracking-widest text-sm font-bold flex items-center justify-center gap-2 transition-all
                         ${status === 'sent'
                           ? 'bg-green-600/20 text-green-500 border-green-500'
                           : status === 'sending'
                             ? 'bg-yellow-600/20 text-yellow-500 border-yellow-500'
                             : 'bg-green-600/20 text-green-500 border-green-500/50 hover:bg-green-600/40'}
                       `}
                    >
                       {status === 'sending' && <Loader2 className="animate-spin" size={16} />}
                       {status === 'sent' && <CheckCircle size={16} />}
                       {status === 'sending' ? 'TRANSMITTING...' : status === 'sent' ? 'TRANSMISSION SENT' : 'SEND TRANSMISSION'}
                    </button>
                 </form>
              </div>
           </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  const [isDark, setIsDark] = useState(true);

  // Calculate Level based on experience
  const level = new Date().getFullYear() - 2022;

  // Sync Dark Mode with HTML element for Tailwind
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-game-dark text-slate-200' : 'bg-slate-100 text-slate-900'}`}>
      <HUD
        level={level}
        isDark={isDark}
        toggleTheme={() => setIsDark(!isDark)}
      />

      <main className="container mx-auto">
        <Hero isDark={isDark} />
        <Skills />
        <Experience />
        <Projects />
        <Stats />
        <Contact />
      </main>

      <footer className="py-8 text-center text-xs text-slate-500 border-t border-white/5">
        <p>GAME OVER? CONTINUE?</p>
        <p className="mt-2">© 2025 Daniele Manna. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
