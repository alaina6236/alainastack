import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './index.css'

// ─── Project Data ────────────────────────────────────────────────────────────
const PROJECTS = {
  vanity: {
    id: 'vanity',
    title: 'Layered',
    description:
      'A skincare AI shelf app that analyzes ingredient interactions via drag and drop. Helps users build safe, effective routines by detecting conflicts before they cause harm.',
    tech: ['React', 'FastAPI', 'ChromaDB', 'Claude API', 'Python'],
    link: null,
    comingSoon: false,
    visitLabel: 'Visit Project',
  },
  bookshelf: {
    id: 'bookshelf',
    title: 'Book Compatibility App',
    description:
      'A reading companion that matches you with books based on your mood, taste, and current read. Uses AI to surface recommendations you actually want.',
    tech: ['Coming Soon'],
    link: null,
    comingSoon: true,
    visitLabel: 'Coming Soon',
  },
  laptop: {
    id: 'laptop',
    title: 'Get to Know Me',
    description:
      'Hi, I am Alaina, a May 2026 graduate with a passion for AI, automation, and building things that actually work. I taught myself Python, RAG pipelines, and LLM development while finishing my degree and I have not stopped building since. I am drawn to roles where I can work across both the technical and human side of a product, whether that is solutions engineering, AI implementation, or product analytics. Outside of building I love skincare, wellness, traveling, trying new foods, and anything that sits at the crossroads of science and creativity.',
    tech: [],
    link: null,
    comingSoon: false,
    visitLabel: null,
    links: [
      { label: 'View Resume', url: 'https://drive.google.com/file/d/1sHrqJmbln19lvcUNZ0y0FLnOw90kQkiq/view?usp=sharing' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/alaina-griffiths/' },
    ],
  },
  plant: {
    id: 'plant',
    title: 'Plant Care Website',
    description:
      'A handcrafted HTML site built to help launch a small business. Built the technical foundation while the founder and her mom brought the kokedama craft to life, giving the team the confidence to officially launch.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Claude Code'],
    link: 'https://better-planet-inspo-site.vercel.app',
    comingSoon: false,
    visitLabel: 'Visit Project',
  },
  record: {
    id: 'record',
    title: 'Music Blending App',
    description:
      "A social music discovery tool that blends two people's listening histories into a shared playlist. Perfect for road trips, dinner parties, or finding your sonic overlap.",
    tech: ['Coming Soon'],
    link: null,
    comingSoon: true,
    visitLabel: 'Coming Soon',
  },
  medicine: {
    id: 'medicine',
    title: 'InsulinIQ',
    description:
      'An AI-powered diabetes insulin stock tracker that monitors usage patterns, predicts reorder dates, and sends low-stock alerts before you run out.',
    tech: ['Python', 'FastAPI', 'Claude API', 'SQLite', 'Twilio'],
    link: null,
    comingSoon: false,
    visitLabel: 'Visit Project',
  },
  filingcabinet: {
    id: 'filingcabinet',
    title: 'Trading AI Research Tool',
    description:
      'An LLM-powered agentic research assistant built at Beehive Investments. Designed RAG pipelines to surface real-time market insights and synthesize investment research at scale using Python, ChromaDB, and the Claude and OpenAI APIs.',
    disclaimer:
      'Note: This project was independently developed using publicly available tools and APIs. No proprietary company data was used or reproduced.',
    tech: ['Python', 'RAG Pipelines', 'OpenAI API', 'Claude API', 'ChromaDB', 'FastAPI'],
    link: null,
    comingSoon: false,
    visitLabel: 'Private Project',
  },
}

const TAG_COLORS = [
  'bg-rose-100 text-rose-700',
  'bg-amber-100 text-amber-700',
  'bg-emerald-100 text-emerald-700',
  'bg-sky-100 text-sky-700',
  'bg-violet-100 text-violet-700',
  'bg-orange-100 text-orange-700',
  'bg-pink-100 text-pink-700',
  'bg-teal-100 text-teal-700',
]

function tagColor(tag, i) {
  if (tag === 'Coming Soon') return 'bg-gray-100 text-gray-500'
  return TAG_COLORS[i % TAG_COLORS.length]
}

const EMOJI = {
  vanity: '🪞',
  bookshelf: '📚',
  laptop: '👋',
  plant: '🌿',
  record: '🎵',
  medicine: '💊',
  filingcabinet: '🗂️',
}

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({ project, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="absolute inset-0 bg-black/45 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.div
        className="relative z-10 rounded-3xl shadow-2xl p-6 sm:p-8 max-w-sm w-full border-2"
        style={{
          background: 'linear-gradient(135deg, #fef9f0 0%, #fdf4e3 100%)',
          borderColor: '#e8c87a',
          fontFamily: "'Nunito', sans-serif",
        }}
        initial={{ scale: 0.72, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.72, opacity: 0, y: 30 }}
        transition={{ type: 'spring', damping: 22, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all hover:scale-110"
          style={{ background: '#f0d890', color: '#8b6a10' }}
        >
          ✕
        </button>
        <div className="text-4xl mb-2">{EMOJI[project.id]}</div>
        <h2
          className="font-bold mb-2"
          style={{ fontFamily: "'Caveat', cursive", fontSize: '1.9rem', color: '#7a4f10', lineHeight: 1.1 }}
        >
          {project.title}
        </h2>
        <p style={{ color: '#8b6a3a', fontSize: '0.875rem', lineHeight: 1.65 }} className="mb-3">
          {project.description}
        </p>
        {project.disclaimer && (
          <p style={{ color: '#a08868', fontSize: '0.75rem', lineHeight: 1.6, fontStyle: 'italic' }} className="mb-3">
            {project.disclaimer}
          </p>
        )}
        {project.tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.map((tag, i) => (
              <span key={tag} className={`text-xs font-semibold px-2.5 py-1 rounded-full ${tagColor(tag, i)}`}>
                {tag}
              </span>
            ))}
          </div>
        )}
        {project.links ? (
          <div className="flex gap-2 mt-1">
            {project.links.map((lnk) => (
              <a
                key={lnk.label}
                href={lnk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 rounded-xl font-semibold text-sm text-center transition-all hover:scale-[1.02] block"
                style={{ background: 'linear-gradient(135deg,#f4c04a,#e8a030)', color: 'white', boxShadow: '0 2px 12px #f4c04a55' }}
              >
                {lnk.label} →
              </a>
            ))}
          </div>
        ) : project.comingSoon ? (
          <button
            disabled
            className="w-full py-2.5 rounded-xl font-semibold text-sm cursor-not-allowed"
            style={{ background: '#f5ead8', color: '#c4a060', border: '1.5px dashed #d4b070' }}
          >
            Coming Soon ✨
          </button>
        ) : project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-2.5 rounded-xl font-semibold text-sm text-center transition-all hover:scale-[1.02]"
            style={{ background: 'linear-gradient(135deg,#f4c04a,#e8a030)', color: 'white', boxShadow: '0 2px 12px #f4c04a55' }}
          >
            {project.visitLabel} →
          </a>
        ) : (
          <button
            disabled
            className="w-full py-2.5 rounded-xl font-semibold text-sm cursor-not-allowed"
            style={{ background: '#f0e0c0', color: '#c4954a', border: '1.5px solid #e0c080' }}
          >
            {project.visitLabel}
          </button>
        )}
      </motion.div>
    </motion.div>
  )
}

// ─── Blinking Eyes ────────────────────────────────────────────────────────────
function BlinkingEyes({ phase }) {
  const [blink, setBlink] = useState(false)
  useEffect(() => {
    if (phase !== 'idle') return
    const schedule = () => {
      const delay = 3000 + Math.random() * 3000
      return setTimeout(() => {
        setBlink(true)
        setTimeout(() => {
          setBlink(false)
          timeoutRef.current = schedule()
        }, 140)
      }, delay)
    }
    const timeoutRef = { current: schedule() }
    return () => clearTimeout(timeoutRef.current)
  }, [phase])

  if (blink) {
    return (
      <>
        <line x1="-4.5" y1="-5" x2="-1.5" y2="-5" stroke="#4a2a10" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="1.5" y1="-5" x2="4.5" y2="-5" stroke="#4a2a10" strokeWidth="1.8" strokeLinecap="round" />
      </>
    )
  }
  return (
    <>
      <ellipse cx="-3" cy="-5" rx="2.8" ry="2.8" fill="#3a2010" />
      <ellipse cx="3" cy="-5" rx="2.8" ry="2.8" fill="#3a2010" />
      <circle cx="-2" cy="-6" r="1" fill="white" />
      <circle cx="4" cy="-6" r="1" fill="white" />
    </>
  )
}

// ─── SVG Avatar ───────────────────────────────────────────────────────────────
function AvatarSVG({ phase }) {
  return (
    <motion.g
      animate={phase === 'idle' ? { y: [0, -3, 0, -1.5, 0] } : {}}
      transition={phase === 'idle' ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' } : {}}
    >
      {/* Shadow */}
      <ellipse cx="0" cy="40" rx="14" ry="4" fill="#000" opacity="0.12" />
      {/* Dress */}
      <path d="M-10,10 Q-13,30 -11,40 L11,40 Q13,30 10,10 Q5,14 0,14 Q-5,14 -10,10Z" fill="#f4a0c0" />
      {/* Collar */}
      <path d="M-5,8 Q0,12 5,8" fill="#fddcb5" />
      {/* Arms */}
      <path d="M-10,14 Q-16,18 -14,26 Q-12,28 -10,24 Q-9,18 -8,14Z" fill="#f4a0c0" />
      <path d="M10,14 Q16,18 14,26 Q12,28 10,24 Q9,18 8,14Z" fill="#f4a0c0" />
      {/* Hands */}
      <circle cx="-13" cy="27" r="3.5" fill="#fddcb5" />
      <circle cx="13" cy="27" r="3.5" fill="#fddcb5" />
      {/* Legs */}
      <rect x="-7" y="37" width="6" height="12" rx="3" fill="#c07090" />
      <rect x="1" y="37" width="6" height="12" rx="3" fill="#c07090" />
      {/* Shoes */}
      <ellipse cx="-4" cy="49" rx="5.5" ry="3" fill="#7b4f3a" />
      <ellipse cx="4" cy="49" rx="5.5" ry="3" fill="#7b4f3a" />
      {/* Neck */}
      <rect x="-4" y="4" width="8" height="7" rx="3.5" fill="#fddcb5" />
      {/* Head */}
      <ellipse cx="0" cy="-5" rx="12" ry="13" fill="#fddcb5" />
      {/* Hair back */}
      <ellipse cx="0" cy="-14" rx="12.5" ry="7" fill="#5c3317" />
      {/* Hair sides */}
      <path d="M-12,-10 Q-15,0 -13,10" stroke="#5c3317" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M12,-10 Q15,0 13,10" stroke="#5c3317" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* Hair top detail */}
      <path d="M-9,-17 Q0,-20 9,-17" stroke="#7a4a25" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Face */}
      <BlinkingEyes phase={phase} />
      {/* Nose */}
      <circle cx="0" cy="-1" r="1.2" fill="#e8b090" />
      {/* Cheeks */}
      <ellipse cx="-7" cy="-1" rx="3.5" ry="2.5" fill="#f9b4c0" opacity="0.55" />
      <ellipse cx="7" cy="-1" rx="3.5" ry="2.5" fill="#f9b4c0" opacity="0.55" />
      {/* Smile */}
      <path d="M-3.5,4 Q0,7.5 3.5,4" stroke="#c07090" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Hair flower accessory */}
      <circle cx="9" cy="-15" r="4" fill="#f9c7d4" />
      <circle cx="9" cy="-15" r="2" fill="#f08090" />
      <circle cx="4" cy="-17" r="2.5" fill="#f9c7d4" />
      <circle cx="4" cy="-17" r="1.2" fill="#f08090" />
    </motion.g>
  )
}

// ─── Speech Bubble (HTML overlay) ────────────────────────────────────────────
function SpeechBubble() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.6, y: 8 }}
      transition={{ type: 'spring', damping: 20, stiffness: 280 }}
      className="pointer-events-none select-none"
      style={{
        fontFamily: "'Caveat', cursive",
        background: 'white',
        border: '2px solid #f0d4a0',
        borderRadius: '18px',
        padding: '8px 14px',
        fontSize: '1.05rem',
        fontWeight: 600,
        color: '#8b5e1a',
        boxShadow: '0 4px 18px rgba(0,0,0,0.12)',
        whiteSpace: 'nowrap',
        position: 'relative',
      }}
    >
      Welcome to Alaina's Stack ✨
      <div
        style={{
          position: 'absolute',
          bottom: '-9px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 0,
          height: 0,
          borderLeft: '7px solid transparent',
          borderRight: '7px solid transparent',
          borderTop: '9px solid white',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-11px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 0,
          height: 0,
          borderLeft: '8px solid transparent',
          borderRight: '8px solid transparent',
          borderTop: '10px solid #f0d4a0',
          zIndex: -1,
        }}
      />
    </motion.div>
  )
}

// ─── Hover-glow clickable SVG group ──────────────────────────────────────────
function ClickableObj({ id, onSelect, isComingSoon, glowColor, children }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.g
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={(e) => { e.stopPropagation(); onSelect(id) }}
      style={{ cursor: 'pointer' }}
      animate={hovered ? { filter: `drop-shadow(0 0 12px ${glowColor})` } : { filter: 'drop-shadow(0 0 0px transparent)' }}
      transition={{ duration: 0.25 }}
    >
      <motion.g
        animate={
          isComingSoon
            ? { opacity: [0.5, 0.65, 0.5] }
            : hovered
            ? { scale: 1.04 }
            : { scale: 1, opacity: 1 }
        }
        transition={
          isComingSoon
            ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.18 }
        }
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        {children}
      </motion.g>
    </motion.g>
  )
}

// ─── Animated lamp flicker ────────────────────────────────────────────────────
function LampGlow() {
  return (
    <motion.ellipse
      cx="677"
      cy="315"
      rx="90"
      ry="65"
      fill="url(#lampGlow)"
      animate={{ opacity: [0.4, 0.75, 0.55, 0.8, 0.4] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

// ─── THE BEDROOM SCENE ────────────────────────────────────────────────────────
function BedroomScene({ onSelect, avatarPhase }) {
  return (
    <svg
      viewBox="0 0 1000 640"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f9edd8" />
          <stop offset="100%" stopColor="#f0dfc0" />
        </linearGradient>
        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8945c" />
          <stop offset="100%" stopColor="#a87438" />
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffe090" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffe090" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rugGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d4a0b8" />
          <stop offset="100%" stopColor="#b47890" />
        </radialGradient>
        <linearGradient id="mirrorRefl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8f0ff" stopOpacity="0.7" />
          <stop offset="40%" stopColor="#f8f0ff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fff8e8" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id="laptopGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffb8d0" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffb8d0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cozyScreenGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff0f5" />
          <stop offset="100%" stopColor="#fde8d8" />
        </linearGradient>
      </defs>

      {/* === WALL === */}
      <rect x="0" y="0" width="1000" height="640" fill="url(#wallGrad)" />
      {/* Subtle wallpaper — small diamond pattern */}
      {Array.from({ length: 16 }).map((_, row) =>
        Array.from({ length: 34 }).map((_, col) => (
          <rect
            key={`wp-${row}-${col}`}
            x={col * 30 + (row % 2) * 15}
            y={row * 32}
            width="8"
            height="8"
            fill="#e8c8a0"
            opacity="0.18"
            transform={`rotate(45 ${col * 30 + (row % 2) * 15 + 4} ${row * 32 + 4})`}
          />
        ))
      )}

      {/* === FLOOR === */}
      <polygon points="0,410 1000,370 1000,640 0,640" fill="url(#floorGrad)" />
      {/* Floorboards */}
      {[0,1,2,3,4,5].map(i => (
        <line key={`fb-${i}`} x1="0" y1={411+i*40} x2="1000" y2={371+i*40}
          stroke="#9a6230" strokeWidth="1.5" opacity="0.25" />
      ))}
      {[120,280,450,600,760,900].map((x,i) => (
        <line key={`fv-${i}`} x1={x} y1="410" x2={x} y2="640"
          stroke="#9a6230" strokeWidth="0.8" opacity="0.15" />
      ))}
      {/* Baseboard */}
      <polygon points="0,410 1000,370 1000,385 0,425" fill="#d4b888" opacity="0.5" />

      {/* Rug */}
      <ellipse cx="500" cy="515" rx="295" ry="82" fill="url(#rugGrad)" opacity="0.65" />
      <ellipse cx="500" cy="515" rx="278" ry="70" fill="none" stroke="#c890a8" strokeWidth="2.2" opacity="0.5" />
      <ellipse cx="500" cy="515" rx="250" ry="58" fill="none" stroke="#d8a8c0" strokeWidth="1.5" opacity="0.35" />
      {/* Rug fringe */}
      {Array.from({length:18}).map((_,i) => (
        <line key={`rf-${i}`} x1={210+i*18} y1="597" x2={208+i*18} y2="609"
          stroke="#c890a8" strokeWidth="1.5" opacity="0.4" />
      ))}

      {/* === WINDOW === */}
      <rect x="390" y="22" width="220" height="195" rx="10" fill="#c8b090" />
      <rect x="400" y="32" width="200" height="175" rx="7" fill="#dceeff" opacity="0.85" />
      {/* Sky outside */}
      <rect x="400" y="32" width="200" height="175" rx="7" fill="url(#windowLight2)" />
      <defs>
        <linearGradient id="windowLight2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8e8ff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#f0f8ff" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Little clouds */}
      <ellipse cx="440" cy="75" rx="25" ry="12" fill="white" opacity="0.5" />
      <ellipse cx="455" cy="68" rx="18" ry="12" fill="white" opacity="0.5" />
      <ellipse cx="425" cy="70" rx="16" ry="10" fill="white" opacity="0.4" />
      <ellipse cx="540" cy="100" rx="22" ry="10" fill="white" opacity="0.4" />
      <ellipse cx="555" cy="94" rx="15" ry="10" fill="white" opacity="0.4" />
      {/* Window panes */}
      <line x1="500" y1="32" x2="500" y2="207" stroke="#c8b090" strokeWidth="4" />
      <line x1="400" y1="120" x2="600" y2="120" stroke="#c8b090" strokeWidth="4" />
      {/* Window sill */}
      <rect x="386" y="205" width="228" height="12" rx="4" fill="#d4b888" />
      {/* Curtains */}
      <path d="M378,14 Q368,75 382,155 Q370,198 385,225 L385,14Z" fill="#f0a0b8" />
      <path d="M622,14 Q632,75 618,155 Q630,198 615,225 L615,14Z" fill="#f0a0b8" />
      {/* Curtain fold lines */}
      <path d="M378,14 Q374,50 380,90" stroke="#d88090" strokeWidth="1.5" fill="none" />
      <path d="M622,14 Q626,50 620,90" stroke="#d88090" strokeWidth="1.5" fill="none" />
      {/* Curtain ties */}
      <ellipse cx="384" cy="155" rx="9" ry="14" fill="#d4788a" />
      <ellipse cx="616" cy="155" rx="9" ry="14" fill="#d4788a" />
      {/* Curtain rod */}
      <rect x="360" y="8" width="280" height="9" rx="4.5" fill="#c8a468" />
      <circle cx="360" cy="12.5" r="7" fill="#d8b478" />
      <circle cx="640" cy="12.5" r="7" fill="#d8b478" />
      {/* Light beam from window */}
      <polygon points="430,207 570,207 640,380 360,380" fill="#fff8e0" opacity="0.06" />

      {/* === BEDSIDE TABLE + LAMP === */}
      <rect x="638" y="330" width="118" height="95" rx="7" fill="#c8985e" />
      <rect x="628" y="325" width="138" height="11" rx="5" fill="#d8a870" />
      <rect x="648" y="368" width="88" height="7" rx="2" fill="#b88448" />
      <rect x="645" y="340" width="88" height="34" rx="4" fill="#b47840" />
      <circle cx="689" cy="357" r="4.5" fill="#d8a870" />
      {/* Lamp stem */}
      <rect x="675" y="278" width="14" height="50" rx="6" fill="#e8c870" />
      {/* Lamp shade */}
      <path d="M648,256 L706,256 L696,285 L658,285Z" fill="#f4d888" />
      <path d="M648,256 L706,256" stroke="#d8b870" strokeWidth="2.5" />
      {/* Glow */}
      <LampGlow />
      {/* Small items on bedside table */}
      <rect x="648" y="313" width="22" height="14" rx="3" fill="#f0e0c8" opacity="0.85" />
      <circle cx="695" cy="320" r="6" fill="#e8c880" opacity="0.7" />

      {/* === BED === */}
      <rect x="634" y="350" width="366" height="215" rx="10" fill="#c89060" />
      {/* Headboard */}
      <rect x="940" y="282" width="60" height="290" rx="14" fill="#d8a870" />
      <rect x="950" y="292" width="40" height="270" rx="10" fill="#c49050" />
      {/* Headboard detail */}
      <rect x="955" y="310" width="30" height="80" rx="6" fill="#d4a060" opacity="0.5" />
      <rect x="955" y="400" width="30" height="80" rx="6" fill="#d4a060" opacity="0.5" />
      {/* Mattress */}
      <rect x="644" y="360" width="332" height="192" rx="9" fill="#f4e4cc" />
      {/* Blanket */}
      <rect x="644" y="432" width="332" height="120" rx="9" fill="#e8c0cc" />
      <path d="M644,455 Q810,445 976,455" stroke="#d8a8b8" strokeWidth="2" fill="none" />
      <path d="M644,478 Q810,468 976,478" stroke="#d8a8b8" strokeWidth="2" fill="none" />
      <path d="M644,500 Q810,490 976,500" stroke="#d8a8b8" strokeWidth="1.5" fill="none" />
      {/* Blanket fold */}
      <path d="M644,432 Q680,425 710,432 L710,452 Q680,444 644,450Z" fill="#eeccd8" />
      {/* Pillow */}
      <rect x="895" y="370" width="65" height="78" rx="14" fill="#ffe8f0" />
      <rect x="905" y="380" width="45" height="58" rx="10" fill="#ffd8e8" />
      {/* Pillow 2 */}
      <rect x="840" y="375" width="50" height="65" rx="12" fill="#f0e8ff" />
      {/* Stuffed bear */}
      <circle cx="730" cy="445" r="20" fill="#f4c890" />
      <circle cx="719" cy="430" r="11" fill="#f4c890" />
      <circle cx="741" cy="430" r="11" fill="#f4c890" />
      <ellipse cx="723" cy="431" rx="4" ry="3" fill="#e8b880" />
      <ellipse cx="737" cy="431" rx="4" ry="3" fill="#e8b880" />
      <circle cx="724" cy="448" r="3.5" fill="#8b5e2a" />
      <circle cx="736" cy="448" r="3.5" fill="#8b5e2a" />
      <ellipse cx="730" cy="455" rx="4" ry="2.5" fill="#7a4a1a" opacity="0.7" />
      <path d="M727,452 Q730,456 733,452" stroke="#7a4a1a" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* === BOOKSHELF === */}
      <ClickableObj id="bookshelf" onSelect={onSelect} isComingSoon={true} glowColor="#90b8ff">
        <rect x="10" y="115" width="168" height="280" rx="7" fill="#c8985e" />
        <rect x="18" y="122" width="152" height="266" rx="4" fill="#faf0e0" />
        {/* Shelves */}
        {[195, 248, 302].map((y, i) => (
          <rect key={`sh-${i}`} x="10" y={y} width="168" height="9" rx="2.5" fill="#b48040" />
        ))}
        {/* Books row 1 */}
        {[
          {x:24,w:15,h:58,c:'#e87878'},{x:41,w:13,h:52,c:'#78a8e8'},{x:56,w:17,h:60,c:'#90d480'},
          {x:75,w:12,h:55,c:'#e8d068'},{x:89,w:14,h:57,c:'#c890e8'},{x:105,w:13,h:53,c:'#e8a860'},
          {x:120,w:15,h:58,c:'#68c8d8'},{x:137,w:12,h:52,c:'#e8a8b8'},
        ].map((b,i)=>(
          <rect key={`b1-${i}`} x={b.x} y={195-b.h+8} width={b.w} height={b.h} rx="2" fill={b.c} />
        ))}
        {/* Books row 2 */}
        {[
          {x:24,w:19,h:44,c:'#d07858'},{x:45,w:14,h:42,c:'#58a858'},{x:61,w:17,h:46,c:'#8058c8'},
          {x:80,w:13,h:43,c:'#c8b848'},{x:95,w:16,h:45,c:'#4898c8'},{x:113,w:14,h:42,c:'#c87878'},
          {x:129,w:17,h:45,c:'#78c898'},
        ].map((b,i)=>(
          <rect key={`b2-${i}`} x={b.x} y={248-b.h+8} width={b.w} height={b.h} rx="2" fill={b.c} />
        ))}
        {/* Books row 3 */}
        {[
          {x:24,w:21,h:46,c:'#b86838'},{x:47,w:16,h:43,c:'#3878b8'},{x:65,w:18,h:47,c:'#b83898'},
          {x:85,w:15,h:44,c:'#78b838'},{x:102,w:17,h:46,c:'#b89838'},{x:121,w:14,h:43,c:'#3838b8'},
        ].map((b,i)=>(
          <rect key={`b3-${i}`} x={b.x} y={302-b.h+8} width={b.w} height={b.h} rx="2" fill={b.c} />
        ))}
        {/* Top shelf decorations */}
        <rect x="22" y="122" width="28" height="32" rx="4" fill="#e898a0" opacity="0.85" />
        <rect x="55" y="127" width="22" height="27" rx="3" fill="#98c8e8" opacity="0.85" />
        <circle cx="98" cy="137" r="11" fill="#e8d098" opacity="0.8" />
        <circle cx="98" cy="137" r="7" fill="#d8c080" opacity="0.8" />
        {/* Tiny succulent */}
        <rect x="118" y="126" width="24" height="17" rx="4" fill="#d4a870" />
        <ellipse cx="130" cy="125" rx="10" ry="7" fill="#58a038" />
        <path d="M130,118 Q127,111 130,107 Q133,111 130,118" fill="#489030" />
        {/* Coming soon badge */}
        <rect x="44" y="362" width="98" height="24" rx="10" fill="#b8d8f8" opacity="0.75" />
        <text x="93" y="379" textAnchor="middle" fontSize="11" fill="#3870b0" fontFamily="Nunito,sans-serif" fontWeight="700">coming soon</text>
      </ClickableObj>

      {/* === DESK === */}
      <rect x="290" y="382" width="350" height="20" rx="7" fill="#d8a870" />
      <rect x="300" y="400" width="20" height="90" rx="6" fill="#c89050" />
      <rect x="605" y="400" width="20" height="90" rx="6" fill="#c89050" />
      {/* Desk side panel */}
      <rect x="298" y="400" width="328" height="12" rx="4" fill="#b88040" opacity="0.4" />
      {/* Pencil cup */}
      <rect x="558" y="358" width="30" height="27" rx="5" fill="#e8c078" />
      <line x1="565" y1="358" x2="563" y2="340" stroke="#d06040" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="573" y1="358" x2="572" y2="338" stroke="#f8f8e8" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="581" y1="358" x2="582" y2="341" stroke="#4080c0" strokeWidth="3.5" strokeLinecap="round" />
      {/* Notebook */}
      <rect x="312" y="366" width="58" height="20" rx="3" fill="#f8b8b8" transform="rotate(-3 312 366)" />
      <line x1="318" y1="373" x2="363" y2="370" stroke="#e09090" strokeWidth="1.3" />
      <line x1="318" y1="379" x2="363" y2="376" stroke="#e09090" strokeWidth="1.3" />
      {/* Coffee mug */}
      <rect x="398" y="355" width="28" height="30" rx="5" fill="#b87850" />
      <path d="M426,363 Q438,363 438,374 Q438,385 426,385" stroke="#a86840" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <rect x="401" y="348" width="22" height="10" rx="3" fill="#e8d8c0" opacity="0.65" />
      {/* Steam */}
      <motion.path d="M406,348 Q409,340 406,334" stroke="#d8cfc0" strokeWidth="2" fill="none" strokeLinecap="round"
        animate={{ opacity:[0.2,0.7,0.2] }} transition={{ duration:2.2, repeat:Infinity }} />
      <motion.path d="M414,346 Q417,338 414,332" stroke="#d8cfc0" strokeWidth="2" fill="none" strokeLinecap="round"
        animate={{ opacity:[0.6,0.2,0.6] }} transition={{ duration:2.2, repeat:Infinity, delay:0.6 }} />

      {/* === LAPTOP (About Me) === */}
      <ClickableObj id="laptop" onSelect={onSelect} isComingSoon={false} glowColor="#ffb0d0">
        {/* Warm pink glow */}
        <motion.ellipse cx="460" cy="355" rx="95" ry="50" fill="url(#laptopGlow)"
          animate={{ opacity:[0.2,0.5,0.2] }} transition={{ duration:3.5, repeat:Infinity }} />
        {/* Laptop base — warm cream */}
        <rect x="407" y="380" width="136" height="12" rx="4" fill="#e8c8a0" />
        <rect x="400" y="389" width="150" height="7" rx="3.5" fill="#d8b890" />
        {/* Screen housing — warm rose */}
        <rect x="416" y="298" width="118" height="85" rx="7" fill="#e8b8a8" />
        {/* Screen bezel */}
        <rect x="422" y="304" width="106" height="74" rx="5" fill="url(#cozyScreenGrad)" />
        {/* Soft sparkles on screen */}
        <text x="446" y="336" fontSize="11" fill="#f4a0b0" opacity="0.8" fontFamily="sans-serif">✦</text>
        <text x="468" y="322" fontSize="8" fill="#f4c04a" opacity="0.7" fontFamily="sans-serif">✦</text>
        <text x="492" y="340" fontSize="10" fill="#f4a0b0" opacity="0.6" fontFamily="sans-serif">✦</text>
        <text x="458" y="358" fontSize="7" fill="#f4c04a" opacity="0.5" fontFamily="sans-serif">✦</text>
        {/* Heart center of screen */}
        <text x="475" y="348" fontSize="18" textAnchor="middle" fill="#f08090" opacity="0.85" fontFamily="sans-serif">♥</text>
        {/* Hinge */}
        <rect x="416" y="380" width="118" height="6" rx="2.5" fill="#d8a880" />
        {/* Keyboard — warm tones */}
        <rect x="416" y="385" width="118" height="9" rx="4" fill="#e8c898" />
        {[0,1,2,3,4,5].map(i => (
          <rect key={`k-${i}`} x={420+i*18} y="387" width="13" height="4.5" rx="1.2" fill="#d8b880" />
        ))}
        {/* Heart sticker on lid */}
        <text x="490" y="312" fontSize="12" fill="#f08090" fontFamily="sans-serif" opacity="0.9">♥</text>
        {/* Star sticker on lid */}
        <text x="428" y="368" fontSize="10" fill="#f4c04a" fontFamily="sans-serif" opacity="0.85">★</text>
        {/* Small logo circle */}
        <circle cx="475" cy="293" r="5" fill="#e8b0a0" opacity="0.4" />
      </ClickableObj>

      {/* === VANITY / MIRROR === */}
      <ClickableObj id="vanity" onSelect={onSelect} isComingSoon={false} glowColor="#ffb0cc">
        {/* Vanity table */}
        <rect x="28" y="363" width="195" height="20" rx="7" fill="#d8a870" />
        <rect x="36" y="381" width="18" height="80" rx="6" fill="#c89050" />
        <rect x="193" y="381" width="18" height="80" rx="6" fill="#c89050" />
        {/* Surface items */}
        {/* Perfume */}
        <rect x="62" y="340" width="20" height="25" rx="4" fill="#d8c8f0" opacity="0.88" />
        <rect x="67" y="334" width="10" height="9" rx="2.5" fill="#c8b8e0" />
        <rect x="70.5" y="329" width="4" height="7" rx="1.5" fill="#b0a0d0" />
        {/* Small round mirror */}
        <circle cx="108" cy="352" r="15" fill="#b8d0e8" opacity="0.55" />
        <circle cx="108" cy="352" r="13" fill="url(#mirrorRefl)" />
        <circle cx="108" cy="352" r="15" fill="none" stroke="#d8a870" strokeWidth="2.8" />
        {/* Makeup palette */}
        <rect x="132" y="344" width="46" height="24" rx="5" fill="#f0b0c0" />
        {[0,1,2,3].map(i => (
          <circle key={`p-${i}`} cx={140+i*11} cy="356" r="4.5"
            fill={['#f07878','#e870c0','#7888e8','#e8d070'][i]} />
        ))}
        {/* Skincare bottle */}
        <rect x="46" y="340" width="13" height="26" rx="5" fill="#b8e8d0" opacity="0.92" />
        <rect x="48" y="334" width="9" height="8" rx="3" fill="#98c8b0" />
        {/* BIG MIRROR FRAME */}
        <rect x="42" y="120" width="165" height="243" rx="14" fill="#d4a870" />
        <rect x="50" y="128" width="149" height="227" rx="10" fill="url(#mirrorRefl)" />
        {/* Mirror shine */}
        <path d="M60,138 L76,147 L58,188 L46,182Z" fill="white" opacity="0.12" />
        {/* Frame border */}
        <rect x="42" y="120" width="165" height="243" rx="14" fill="none" stroke="#e4c068" strokeWidth="3.5" />
        {/* Corner ornaments */}
        {[[42,120],[207,120],[42,363],[207,363]].map(([cx,cy],i) => (
          <circle key={`orn-${i}`} cx={cx} cy={cy} r="6" fill="#edd070" />
        ))}
        {/* Fairy lights around mirror */}
        {Array.from({length:16}).map((_,i) => {
          const angle = (i/16)*Math.PI*2
          const px = 124 + 100*Math.cos(angle), py = 242 + 142*Math.sin(angle)
          return (
            <motion.circle key={`fl-${i}`} cx={px} cy={py} r="3.5"
              fill={['#ffe090','#ffc0d0','#b8e0ff','#c8ffd0','#e8c0ff'][i%5]}
              animate={{ opacity:[0.3,1,0.3] }}
              transition={{ duration:1.4+(i*0.13), repeat:Infinity, ease:'easeInOut', delay:i*0.09 }} />
          )
        })}
        {/* Vanity stool */}
        <ellipse cx="124" cy="465" rx="48" ry="15" fill="#f0b0c8" />
        <rect x="104" y="451" width="13" height="28" rx="5" fill="#d89090" />
        <rect x="135" y="451" width="13" height="28" rx="5" fill="#d89090" />
        <ellipse cx="124" cy="449" rx="48" ry="15" fill="#f8c0d8" />
        {/* Stool cushion detail */}
        <ellipse cx="124" cy="449" rx="40" ry="11" fill="none" stroke="#e0a8c0" strokeWidth="1.5" />
      </ClickableObj>

      {/* === MEDICINE CABINET === */}
      <ClickableObj id="medicine" onSelect={onSelect} isComingSoon={false} glowColor="#a8ff88">
        {/* Cabinet box */}
        <rect x="822" y="72" width="148" height="172" rx="9" fill="#d8c0a0" />
        <rect x="831" y="80" width="130" height="156" rx="6" fill="#f8f4ec" />
        <rect x="822" y="72" width="148" height="172" rx="9" fill="none" stroke="#c4a060" strokeWidth="2.8" />
        {/* Center divider */}
        <line x1="896" y1="72" x2="896" y2="244" stroke="#c4a060" strokeWidth="1.8" />
        {/* Pill bottles */}
        {/* Bottle 1 - orange Rx */}
        <rect x="835" y="95" width="26" height="44" rx="6" fill="#e87838" />
        <rect x="835" y="89" width="26" height="14" rx="4" fill="#c86020" />
        <rect x="839" y="106" width="18" height="24" rx="2" fill="white" opacity="0.45" />
        <text x="848" y="123" textAnchor="middle" fontSize="8" fill="#a84010" fontFamily="sans-serif" fontWeight="bold">Rx</text>
        {/* Bottle 2 - white */}
        <rect x="867" y="100" width="22" height="36" rx="5" fill="#f0f0f0" />
        <rect x="867" y="94" width="22" height="12" rx="3.5" fill="#d0d0d0" />
        <rect x="870" y="110" width="16" height="18" rx="2" fill="white" opacity="0.4" />
        {/* Bottle 3 - blue, taller */}
        <rect x="900" y="88" width="24" height="48" rx="6" fill="#68a8e8" />
        <rect x="900" y="82" width="24" height="13" rx="4" fill="#4888c8" />
        <rect x="903" y="100" width="18" height="28" rx="2" fill="white" opacity="0.38" />
        {/* Bottle 4 - yellow */}
        <rect x="930" y="96" width="20" height="40" rx="5" fill="#e0c068" />
        <rect x="930" y="90" width="20" height="11" rx="3.5" fill="#c8a850" />
        <rect x="933" y="106" width="14" height="22" rx="2" fill="white" opacity="0.38" />
        {/* Row 2 items */}
        <rect x="835" y="156" width="55" height="20" rx="4" fill="#e0e8f0" />
        <rect x="895" y="158" width="48" height="18" rx="4" fill="#f0e0e8" />
        {/* Row 3 - small items */}
        <rect x="835" y="186" width="28" height="16" rx="3" fill="#e8c8a0" opacity="0.7" />
        <rect x="868" y="188" width="22" height="14" rx="3" fill="#c8e0f0" opacity="0.7" />
        <rect x="895" y="185" width="24" height="17" rx="3" fill="#e8d0f0" opacity="0.7" />
        <rect x="924" y="187" width="20" height="15" rx="3" fill="#d0e8d0" opacity="0.7" />
        {/* Cabinet handle */}
        <circle cx="896" cy="162" r="5" fill="#d8a870" />
        {/* Red cross */}
        <rect x="886" y="255" width="20" height="5" rx="2" fill="#e04848" />
        <rect x="893.5" y="248" width="5" height="20" rx="2" fill="#e04848" />
      </ClickableObj>

      {/* === SMALL SHELF under medicine cabinet === */}
      <rect x="822" y="258" width="148" height="13" rx="5" fill="#d4b880" />
      <rect x="834" y="243" width="20" height="16" rx="4" fill="#f8c8b0" opacity="0.8" />
      <rect x="858" y="246" width="16" height="13" rx="3" fill="#b0d4f0" opacity="0.8" />
      <circle cx="886" cy="250" r="8" fill="#f4d4a0" opacity="0.7" />
      <rect x="898" y="244" width="18" height="15" rx="3" fill="#e0c8f0" opacity="0.7" />
      <rect x="920" y="246" width="14" height="13" rx="3" fill="#c8e8d0" opacity="0.7" />

      {/* === RECORD PLAYER DRESSER === */}
      <ClickableObj id="record" onSelect={onSelect} isComingSoon={true} glowColor="#d0a8ff">
        {/* Dresser body */}
        <rect x="690" y="285" width="210" height="105" rx="7" fill="#c8985e" />
        <rect x="680" y="280" width="230" height="12" rx="5" fill="#d8a870" />
        {/* Drawers */}
        <rect x="698" y="294" width="90" height="43" rx="4" fill="#b48040" />
        <circle cx="743" cy="315.5" r="4.5" fill="#d8a870" />
        <rect x="800" y="294" width="90" height="43" rx="4" fill="#b48040" />
        <circle cx="845" cy="315.5" r="4.5" fill="#d8a870" />
        {/* Second drawer row */}
        <rect x="698" y="341" width="90" height="38" rx="4" fill="#b48040" />
        <circle cx="743" cy="360" r="4" fill="#d8a870" />
        <rect x="800" y="341" width="90" height="38" rx="4" fill="#b48040" />
        <circle cx="845" cy="360" r="4" fill="#d8a870" />
        {/* Record player base on top */}
        <rect x="716" y="240" width="138" height="44" rx="7" fill="#2e2018" />
        {/* Spinning record */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '785px 257px' }}
        >
          <circle cx="785" cy="257" r="34" fill="#1c1c1c" />
          <circle cx="785" cy="257" r="29" fill="#242424" />
          {[14,19,23,27].map((r,i)=>(
            <circle key={`gr-${i}`} cx="785" cy="257" r={r} fill="none" stroke="#383838" strokeWidth="0.7" />
          ))}
          <circle cx="785" cy="257" r="9" fill="#111" />
          <circle cx="785" cy="257" r="7" fill="#c02828" />
          <circle cx="785" cy="257" r="4" fill="#d84040" />
          <circle cx="785" cy="257" r="2" fill="silver" />
        </motion.g>
        {/* Tonearm */}
        <line x1="826" y1="244" x2="804" y2="268" stroke="#909090" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="826" cy="244" r="5.5" fill="#707070" />
        <circle cx="803" cy="269" r="3" fill="#888" />
        {/* Records leaning on wall */}
        <rect x="858" y="214" width="32" height="72" rx="3" fill="#1c1c1c" transform="rotate(4 858 214)" />
        <rect x="864" y="210" width="32" height="72" rx="3" fill="#b82828" transform="rotate(8 864 210)" />
        <rect x="870" y="208" width="32" height="72" rx="3" fill="#2838a0" transform="rotate(13 870 208)" />
        {/* Coming soon badge */}
        <rect x="720" y="358" width="110" height="24" rx="10" fill="#dcc8f8" opacity="0.75" />
        <text x="775" y="375" textAnchor="middle" fontSize="11" fill="#7838c0" fontFamily="Nunito,sans-serif" fontWeight="700">coming soon</text>
      </ClickableObj>

      {/* === PLANT === */}
      <ClickableObj id="plant" onSelect={onSelect} isComingSoon={false} glowColor="#88ee88">
        {/* Pot */}
        <path d="M840,483 Q830,483 826,505 L843,540 L887,540 L904,505 Q900,483 890,483Z" fill="#d86848" />
        <ellipse cx="865" cy="483" rx="28" ry="10" fill="#c05838" />
        <rect x="843" y="534" width="44" height="9" rx="2.5" fill="#b84828" />
        {/* Soil */}
        <ellipse cx="865" cy="483" rx="25" ry="8" fill="#4a3018" />
        {/* Pebbles */}
        <circle cx="856" cy="483" r="3.5" fill="#888" opacity="0.55" />
        <circle cx="866" cy="485" r="3" fill="#777" opacity="0.55" />
        <circle cx="875" cy="482" r="3.5" fill="#888" opacity="0.55" />
        {/* Swaying plant */}
        <motion.g
          animate={{ rotate: [0, 2.5, 0, -2.5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '865px 483px' }}
        >
          {/* Main stem */}
          <path d="M865,483 Q860,450 855,415 Q850,385 858,358" stroke="#3a7830" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          {/* Leaves */}
          <path d="M855,435 Q816,414 811,386 Q834,374 858,406Z" fill="#4a8838" />
          <path d="M861,404 Q900,382 912,355 Q890,341 860,374Z" fill="#3a7830" />
          <path d="M857,462 Q820,450 812,426 Q832,415 860,440Z" fill="#54983e" />
          <path d="M862,378 Q898,360 905,335 Q885,322 860,354Z" fill="#449038" />
          {/* Upper leaves */}
          <path d="M858,358 Q836,330 840,305 Q856,302 866,332Z" fill="#50a040" />
          <path d="M858,358 Q878,328 884,304 Q866,300 857,332Z" fill="#409038" />
          <path d="M858,358 Q856,322 860,298 Q868,299 864,330Z" fill="#5aa848" />
          {/* Leaf vein hints */}
          <path d="M834,405 Q846,398 860,406" stroke="#2a5820" strokeWidth="1.2" fill="none" />
          <path d="M885,370 Q882,380 863,380" stroke="#2a5820" strokeWidth="1.2" fill="none" />
        </motion.g>
      </ClickableObj>

      {/* === FRAMED STOCK CHART — decorative wall art (non-clickable) === */}
      {/* Wooden frame */}
      <rect x="222" y="263" width="68" height="56" rx="5" fill="#c8985e" />
      <rect x="222" y="263" width="68" height="56" rx="5" fill="none" stroke="#b07838" strokeWidth="2.5" />
      {/* Inner canvas */}
      <rect x="228" y="269" width="56" height="44" rx="3" fill="#f5f0e8" />
      {/* Frame inner shadow detail */}
      <rect x="228" y="269" width="56" height="44" rx="3" fill="none" stroke="#e0d0b8" strokeWidth="1" />
      {/* Chart grid lines */}
      <line x1="230" y1="302" x2="282" y2="302" stroke="#e8ddd0" strokeWidth="0.8" />
      <line x1="230" y1="293" x2="282" y2="293" stroke="#e8ddd0" strokeWidth="0.8" />
      <line x1="230" y1="284" x2="282" y2="284" stroke="#e8ddd0" strokeWidth="0.8" />
      {/* Area fill under chart line */}
      <path d="M232,307 L241,303 L250,299 L259,292 L268,288 L277,281 L281,278 L281,310 L232,310Z"
        fill="#5a9840" opacity="0.13" />
      {/* Upward trending chart line */}
      <polyline points="232,307 241,303 250,299 259,292 268,288 277,281 281,278"
        stroke="#5a9840" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Small dot at end of line */}
      <circle cx="281" cy="278" r="2.5" fill="#5a9840" opacity="0.8" />
      {/* Hanging nail */}
      <circle cx="256" cy="263" r="2" fill="#a07838" />

      {/* === FILING CABINET — Trading AI (clickable) === */}
      <ClickableObj id="filingcabinet" onSelect={onSelect} isComingSoon={false} glowColor="#78b8ff">
        {/* Top ledge */}
        <rect x="218" y="397" width="72" height="9" rx="4" fill="#d8aa70" />
        {/* Cabinet body */}
        <rect x="222" y="404" width="64" height="118" rx="6" fill="#c89860" />
        {/* Cabinet body shadow detail */}
        <rect x="222" y="404" width="64" height="118" rx="6" fill="none" stroke="#b07840" strokeWidth="1.5" />
        {/* Drawer 1 */}
        <rect x="227" y="410" width="54" height="32" rx="3" fill="#b88050" />
        <rect x="229" y="412" width="50" height="28" rx="2" fill="#c89060" />
        {/* Drawer 1 handle */}
        <rect x="244" y="422" width="20" height="7" rx="3" fill="#e0b878" />
        <line x1="249" y1="425.5" x2="259" y2="425.5" stroke="#c8a058" strokeWidth="1.2" />
        {/* Drawer 2 */}
        <rect x="227" y="447" width="54" height="32" rx="3" fill="#b88050" />
        <rect x="229" y="449" width="50" height="28" rx="2" fill="#c89060" />
        {/* Drawer 2 handle */}
        <rect x="244" y="459" width="20" height="7" rx="3" fill="#e0b878" />
        <line x1="249" y1="462.5" x2="259" y2="462.5" stroke="#c8a058" strokeWidth="1.2" />
        {/* Drawer 3 */}
        <rect x="227" y="484" width="54" height="32" rx="3" fill="#b88050" />
        <rect x="229" y="486" width="50" height="28" rx="2" fill="#c89060" />
        {/* Drawer 3 handle */}
        <rect x="244" y="496" width="20" height="7" rx="3" fill="#e0b878" />
        <line x1="249" y1="499.5" x2="259" y2="499.5" stroke="#c8a058" strokeWidth="1.2" />
        {/* Cabinet feet */}
        <rect x="225" y="519" width="12" height="7" rx="2" fill="#a07040" />
        <rect x="271" y="519" width="12" height="7" rx="2" fill="#a07040" />
        {/* Small label tabs on drawers */}
        <rect x="229" y="413" width="22" height="6" rx="1.5" fill="#f8f0e0" opacity="0.7" />
        <rect x="229" y="450" width="22" height="6" rx="1.5" fill="#f8f0e0" opacity="0.7" />
        <rect x="229" y="487" width="22" height="6" rx="1.5" fill="#f8f0e0" opacity="0.7" />
      </ClickableObj>

      {/* === AVATAR === */}
      <motion.g
        animate={{ x: avatarPhase === 'welcome' ? 465 : 240, y: avatarPhase === 'welcome' ? 258 : 258 }}
        transition={{ type: 'spring', damping: 16, stiffness: 100, delay: avatarPhase === 'idle' ? 0 : 0 }}
      >
        <g transform="scale(1.9)">
          <AvatarSVG phase={avatarPhase} />
        </g>
      </motion.g>

      {/* === AMBIENT SPARKLES === */}
      {[{x:225,y:55},{x:348,y:98},{x:688,y:48},{x:772,y:75},{x:170,y:380},{x:580,y:30}].map((s,i) => (
        <motion.text key={`sp-${i}`} x={s.x} y={s.y} fontSize="13" fill="#eed888" opacity="0.5"
          textAnchor="middle"
          animate={{ opacity:[0.2,0.75,0.2], scale:[0.8,1.15,0.8] }}
          transition={{ duration:2.2+i*0.4, repeat:Infinity, ease:'easeInOut', delay:i*0.35 }}
          style={{ transformBox:'fill-box', transformOrigin:'center' }}
        >✦</motion.text>
      ))}
    </svg>
  )
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [selected, setSelected] = useState(null)
  const [avatarPhase, setAvatarPhase] = useState('welcome')
  const [showBubble, setShowBubble] = useState(true)
  const containerRef = useRef(null)

  // Auto-dismiss welcome after 3.5s
  useEffect(() => {
    const t = setTimeout(() => {
      setShowBubble(false)
      setAvatarPhase('idle')
    }, 3500)
    return () => clearTimeout(t)
  }, [])

  const dismissWelcome = () => {
    if (avatarPhase === 'welcome') {
      setShowBubble(false)
      setAvatarPhase('idle')
    }
  }

  const handleRoomClick = () => {
    dismissWelcome()
    if (selected) setSelected(null)
  }

  const handleSelect = (id) => {
    dismissWelcome()
    setSelected(id)
  }

  // Compute speech bubble position relative to container
  const getBubbleStyle = () => {
    if (!containerRef.current) return { left: '50%', top: '35%', transform: 'translateX(-50%)' }
    const rect = containerRef.current.getBoundingClientRect()
    // Avatar welcome position: SVG coords (465, 258), scale 1.9
    // In SVG viewBox 1000x640, avatar head is at ~(465, 258-55*1.9) = (465, 154)
    const svgX = 465, svgY = 165
    const scaleX = rect.width / 1000
    const scaleY = rect.height / 640
    return {
      left: `${svgX * scaleX}px`,
      top: `${svgY * scaleY}px`,
      transform: 'translateX(-50%)',
      position: 'absolute',
    }
  }

  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#1a0f07' }}
      onClick={handleRoomClick}
    >
      {/* Room scene */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full">
        <BedroomScene onSelect={handleSelect} avatarPhase={avatarPhase} />
      </div>

      {/* Speech bubble overlay */}
      <AnimatePresence>
        {showBubble && (
          <div style={getBubbleStyle()}>
            <SpeechBubble />
          </div>
        )}
      </AnimatePresence>

      {/* Page title */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none">
        <motion.h1
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9 }}
          className="font-bold drop-shadow-lg"
          style={{ fontFamily: "'Caveat', cursive", fontSize: 'clamp(1.6rem,4vw,2.6rem)', color: '#a855f7' }}
        >
          Alaina's Stack
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-1"
          style={{ color: '#a855f7', fontFamily: "'Caveat', cursive", fontSize: 'clamp(1.1rem,2.2vw,1.4rem)' }}
        >
          Click a glowing object to explore a project
        </motion.p>
      </div>

      {/* Bottom hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none z-10"
      >
        <p className="text-center" style={{ color: '#e9d5ff', fontFamily: "'Caveat', cursive", fontSize: 'clamp(1.1rem,2.2vw,1.4rem)', textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>
          ✨ Hover over objects to see what's inside ✨
        </p>
      </motion.div>

      {/* Project card */}
      <AnimatePresence>
        {selected && <ProjectCard project={PROJECTS[selected]} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  )
}
