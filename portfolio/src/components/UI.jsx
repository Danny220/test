import React, { useState } from 'react';
import { useStore } from '../store';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { X, Settings as SettingsIcon, Volume2, VolumeX, Monitor, Sun, Moon } from 'lucide-react';

// --- DATA ---
const SKILLS = {
  frontend: ['React', 'Angular', 'TypeScript', 'Tailwind', 'Three.js'],
  backend: ['Node.js', 'C#', 'Python', 'SQL', 'Docker']
};

export const UI = () => {
  const { isUIOpen, activeModal, closeModal, isMuted, toggleMute, graphicsQuality, setGraphics } = useStore();

  // HUD
  return (
    <>
      {/* HUD - Always Visible */}
      <div className="fixed top-0 left-0 p-4 pointer-events-none z-10 text-white font-mono">
         <div className="flex items-center gap-4">
            <div className="bg-black/50 p-2 rounded border border-cyan-500/50 backdrop-blur-md pointer-events-auto">
               <h1 className="text-xl font-bold text-cyan-400">DANIELE MANNA</h1>
               <div className="text-xs text-cyan-600">Level 3 Developer</div>
            </div>

            <button
              className="bg-black/50 p-2 rounded border border-white/20 hover:bg-white/10 pointer-events-auto transition-colors"
              onClick={() => useStore.getState().openModal('settings')}
            >
               <SettingsIcon size={20} />
            </button>
         </div>
      </div>

      <div className="fixed bottom-4 left-4 text-xs text-slate-500 font-mono pointer-events-none z-10">
         WASD to Move | SPACE to Jump
      </div>

      {/* Modals Overlay */}
      <AnimatePresence>
        {isUIOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={(e) => { if(e.target === e.currentTarget) closeModal(); }}
          >
             {activeModal === 'skills' && <SkillSorter onClose={closeModal} />}
             {activeModal === 'settings' && <SettingsMenu onClose={closeModal} isMuted={isMuted} toggleMute={toggleMute} graphics={graphicsQuality} setGraphics={setGraphics} />}
             {activeModal && activeModal.startsWith('project') && <ProjectCard id={activeModal} onClose={closeModal} />}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- SUB-COMPONENTS ---

const SkillSorter = ({ onClose }) => {
  const [items, setItems] = useState(SKILLS.frontend);
  const [activeTab, setActiveTab] = useState('frontend');

  const currentItems = activeTab === 'frontend' ? items : SKILLS.backend; // Simplified for demo, really needs separate state per tab if we reorder

  return (
    <motion.div
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.9, y: 20 }}
      className="bg-slate-900 border border-cyan-500 rounded-lg p-6 w-[90%] max-w-2xl shadow-[0_0_50px_rgba(34,211,238,0.2)]"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-cyan-400 font-mono">SKILL_DATABASE.exe</h2>
        <button onClick={onClose}><X className="text-cyan-500 hover:text-white" /></button>
      </div>

      <div className="flex gap-2 mb-4">
        <button onClick={() => setActiveTab('frontend')} className={`px-4 py-2 rounded ${activeTab === 'frontend' ? 'bg-cyan-900 text-cyan-100' : 'bg-slate-800 text-slate-400'}`}>Frontend</button>
        <button onClick={() => setActiveTab('backend')} className={`px-4 py-2 rounded ${activeTab === 'backend' ? 'bg-cyan-900 text-cyan-100' : 'bg-slate-800 text-slate-400'}`}>Backend</button>
      </div>

      <div className="bg-slate-950 p-4 rounded min-h-[300px]">
        <p className="text-xs text-slate-500 mb-2">// DRAG TO PRIORITIZE MEMORY BANKS</p>
        <Reorder.Group axis="y" values={items} onReorder={setItems} className="space-y-2">
           {items.map(item => (
             <Reorder.Item key={item} value={item} className="bg-slate-800 p-3 rounded border border-slate-700 flex items-center justify-between cursor-grab active:cursor-grabbing">
                <span className="font-mono text-cyan-100">{item}</span>
                <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
             </Reorder.Item>
           ))}
        </Reorder.Group>
      </div>
    </motion.div>
  );
};

const SettingsMenu = ({ onClose, isMuted, toggleMute, graphics, setGraphics }) => (
    <motion.div
      initial={{ scale: 0.9 }}
      animate={{ scale: 1 }}
      className="bg-slate-900 border border-pink-500 rounded-lg p-6 w-[400px]"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-pink-500 font-mono">SYSTEM SETTINGS</h2>
        <button onClick={onClose}><X className="text-pink-500 hover:text-white" /></button>
      </div>

      <div className="space-y-6">
         <div className="flex items-center justify-between">
            <span className="text-white flex items-center gap-2"><Volume2 size={16} /> Audio</span>
            <button onClick={toggleMute} className={`p-2 rounded ${isMuted ? 'bg-red-900 text-red-200' : 'bg-green-900 text-green-200'}`}>
               {isMuted ? 'MUTED' : 'ACTIVE'}
            </button>
         </div>

         <div>
            <span className="text-white flex items-center gap-2 mb-2"><Monitor size={16} /> Graphics Quality</span>
            <div className="flex gap-2">
               {['low', 'medium', 'high'].map(q => (
                  <button
                    key={q}
                    onClick={() => setGraphics(q)}
                    className={`flex-1 py-1 rounded text-xs uppercase ${graphics === q ? 'bg-pink-600 text-white' : 'bg-slate-800 text-slate-400'}`}
                  >
                    {q}
                  </button>
               ))}
            </div>
         </div>
      </div>
    </motion.div>
);

const ProjectCard = ({ id, onClose }) => (
    <motion.div
      initial={{ scale: 0.9 }}
      animate={{ scale: 1 }}
      className="bg-slate-900 border border-yellow-500 rounded-lg p-6 w-[500px]"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-yellow-500 font-mono">PROJECT_DATA_{id.split(':')[1]}</h2>
        <button onClick={onClose}><X className="text-yellow-500 hover:text-white" /></button>
      </div>

      <div className="aspect-video bg-black mb-4 flex items-center justify-center border border-slate-700">
         <span className="text-slate-500 font-mono">PREVIEW_IMAGE_MISSING</span>
      </div>

      <p className="text-slate-300 mb-6">
        A revolutionary system for organizing outings. Built with the latest tech stack.
      </p>

      <div className="flex gap-4">
         <button onClick={() => window.open('https://example.com')} className="flex-1 py-3 bg-yellow-500 text-black font-bold rounded hover:bg-yellow-400">
            LAUNCH DEMO
         </button>
         <button onClick={() => window.open('https://github.com')} className="flex-1 py-3 border border-yellow-500 text-yellow-500 font-bold rounded hover:bg-yellow-500/10">
            VIEW SOURCE
         </button>
      </div>
    </motion.div>
);
