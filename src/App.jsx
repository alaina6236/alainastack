import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import headshot from './assets/headshot.jpg'

const pageAnim = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -6,  transition: { duration: 0.15, ease: 'easeIn' } },
}

function Lily({ style }) {
  return (
    <svg viewBox="0 0 200 280" fill="none" style={{ pointerEvents: 'none', ...style }}>
      <path d="M100,270 C98,240 94,210 96,180 C98,152 104,130 100,100" stroke="#c4b89a" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M97,200 C80,188 62,176 56,160 C70,158 90,172 97,200Z" stroke="#c4b89a" strokeWidth="1.2" fill="rgba(196,184,154,0.08)"/>
      <path d="M98,196 C82,190 76,184 74,174" stroke="#c4b89a" strokeWidth="0.8" fill="none" opacity="0.6"/>
      <path d="M100,163 C118,150 136,138 142,122 C128,120 108,134 100,163Z" stroke="#c4b89a" strokeWidth="1.2" fill="rgba(196,184,154,0.08)"/>
      <path d="M101,161 C118,152 126,146 128,136" stroke="#c4b89a" strokeWidth="0.8" fill="none" opacity="0.6"/>
      <path d="M100,100 C78,78 62,50 66,26 C80,30 95,60 100,100Z" stroke="#c4b89a" strokeWidth="1.3" fill="rgba(196,184,154,0.1)"/>
      <path d="M100,100 C122,78 138,50 134,26 C120,30 105,60 100,100Z" stroke="#c4b89a" strokeWidth="1.3" fill="rgba(196,184,154,0.1)"/>
      <path d="M100,100 C70,94 42,88 28,70 C38,58 66,70 100,100Z" stroke="#c4b89a" strokeWidth="1.3" fill="rgba(196,184,154,0.1)"/>
      <path d="M100,100 C130,94 158,88 172,70 C162,58 134,70 100,100Z" stroke="#c4b89a" strokeWidth="1.3" fill="rgba(196,184,154,0.1)"/>
      <path d="M100,100 C84,70 78,42 88,20 C100,26 106,56 100,100Z" stroke="#c4b89a" strokeWidth="1.3" fill="rgba(196,184,154,0.1)"/>
      <path d="M100,100 C116,70 122,42 112,20 C100,26 94,56 100,100Z" stroke="#c4b89a" strokeWidth="1.3" fill="rgba(196,184,154,0.1)"/>
      <circle cx="100" cy="100" r="6" stroke="#c4b89a" strokeWidth="1.2" fill="rgba(196,184,154,0.18)"/>
      <line x1="100" y1="94" x2="97" y2="82" stroke="#c4b89a" strokeWidth="1" strokeLinecap="round"/>
      <circle cx="97" cy="80" r="2.5" fill="#c4b89a" opacity="0.42"/>
      <line x1="100" y1="94" x2="105" y2="83" stroke="#c4b89a" strokeWidth="1" strokeLinecap="round"/>
      <circle cx="106" cy="81" r="2" fill="#c4b89a" opacity="0.38"/>
      <line x1="100" y1="94" x2="93" y2="85" stroke="#c4b89a" strokeWidth="1" strokeLinecap="round"/>
      <circle cx="92" cy="84" r="2" fill="#c4b89a" opacity="0.38"/>
    </svg>
  )
}

function ImgSlot() {
  return (
    <div style={{
      width: 148, flexShrink: 0, alignSelf: 'stretch',
      border: '1.5px dashed #cfc0a8', borderRadius: 8,
      background: 'rgba(196,184,154,.05)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
    }}>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="5" width="18" height="13" rx="2.5" stroke="#c4b89a" strokeWidth="1.3"/>
        <circle cx="7.5" cy="10" r="2" stroke="#c4b89a" strokeWidth="1"/>
        <path d="M2 15 l4-4 4 4 4-5 6 5" stroke="#c4b89a" strokeWidth="1.1" fill="none" strokeLinejoin="round"/>
      </svg>
      <span style={{ fontSize: 10, color: '#c4b89a', textAlign: 'center', lineHeight: 1.5, fontFamily: "'Mulish',sans-serif" }}>
        Drop a screenshot<br/>or browse files
      </span>
    </div>
  )
}

function Tag({ label }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, letterSpacing: '.07em', textTransform: 'uppercase',
      color: 'var(--accent)', border: '1px solid var(--accent)',
      borderRadius: 999, padding: '3px 9px', whiteSpace: 'nowrap',
    }}>{label}</span>
  )
}

function Btn({ href, label, filled = false }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{
      display: 'inline-flex', alignItems: 'center',
      fontSize: 10, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase',
      padding: '5px 13px', borderRadius: 999, textDecoration: 'none', whiteSpace: 'nowrap',
      ...(filled ? { background: 'var(--ink)', color: 'var(--paper)' }
                 : { border: '1.5px solid var(--ink)', color: 'var(--ink)' }),
    }}>{label}</a>
  )
}

function Dot({ color = 'var(--accent)', glow }) {
  return (
    <span style={{
      width: 7, height: 7, borderRadius: '50%', background: color,
      flexShrink: 0, display: 'inline-block',
      boxShadow: glow ? `0 0 0 3px ${glow}` : undefined,
    }}/>
  )
}

// ── COVER ─────────────────────────────────────────────────────────────────────

function CoverTab() {
  return (
    <motion.div key="cover" {...pageAnim} style={{
      height: '100%', display: 'flex', gap: 32,
      alignItems: 'flex-start', position: 'relative', overflow: 'hidden',
    }}>
      {/* left lockup */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600, marginBottom: 12 }}>
          <span style={{ width: 30, height: 1, background: 'var(--accent)', display: 'inline-block' }}/>
          2026 · AI Solutions
        </div>

        <h1 style={{ margin: '0 0 6px', lineHeight: .82, fontWeight: 400 }}>
          <span style={{ display: 'block', fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 'clamp(58px,8vw,108px)', letterSpacing: '-.01em', textTransform: 'uppercase', color: 'var(--ink)' }}>
            Port<span style={{ fontFamily: "'Tangerine',cursive", fontWeight: 700, textTransform: 'none', fontSize: '1.18em', letterSpacing: 0, color: 'var(--accent)', marginLeft: '.04em' }}>folio</span>
          </span>
        </h1>

        <div style={{ fontFamily: "'Tangerine',cursive", fontWeight: 700, fontSize: 'clamp(44px,5.2vw,66px)', lineHeight: .9, color: 'var(--ink)', marginBottom: 14 }}>
          Alaina Griffiths
        </div>

        <p style={{ margin: '0 0 18px', fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 19, color: 'var(--muted)', maxWidth: '28ch', lineHeight: 1.4 }}>
          Building AI tools where there is a need.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 11, fontWeight: 700, letterSpacing: '.06em', padding: '7px 15px', borderRadius: 999, background: 'var(--ink)', color: 'var(--paper)' }}>
            <Dot color="#9cc49a" glow="rgba(156,196,154,.25)"/>Open to Work
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: 11, fontWeight: 700, letterSpacing: '.06em', padding: '7px 15px', borderRadius: 999, border: '1.5px solid var(--ink)', color: 'var(--ink)' }}>
            Open to Relocation
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px', fontSize: 11, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 20 }}>
          <span>Claude</span><span style={{ color: 'var(--accent)' }}>·</span>
          <span>Python</span><span style={{ color: 'var(--accent)' }}>·</span>
          <span>APIs</span><span style={{ color: 'var(--accent)' }}>·</span>
          <span>Vercel</span>
        </div>

        <div style={{ paddingTop: 16, borderTop: '1px solid var(--line)', display: 'flex', flexWrap: 'wrap', gap: '4px 16px', fontSize: 13 }}>
          <a href="mailto:alainagriffiths01@gmail.com" style={{ color: 'var(--ink)', textDecoration: 'none', borderBottom: '1px solid var(--accent)', paddingBottom: 1 }}>
            alainagriffiths01@gmail.com
          </a>
          <span style={{ color: 'var(--line)' }}>/</span>
          <a href="https://www.linkedin.com/in/alaina-griffiths" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', textDecoration: 'none', borderBottom: '1px solid var(--accent)', paddingBottom: 1 }}>
            linkedin.com/in/alaina-griffiths
          </a>
        </div>
      </div>

      {/* right: polaroid */}
      <div style={{ flexShrink: 0, position: 'relative', marginTop: 10, marginRight: 16 }}>
        <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%) rotate(-3deg)', width: 110, height: 30, background: 'rgba(214,205,186,.55)', border: '1px solid rgba(180,168,144,.4)', boxShadow: '0 1px 3px rgba(0,0,0,.12)', zIndex: 3 }}/>
        <div style={{ background: '#fffdf8', padding: '12px 12px 48px', borderRadius: 2, boxShadow: '0 16px 30px -12px rgba(60,50,38,.5)', transform: 'rotate(2.5deg)', width: 224 }}>
          <img src={headshot} alt="Alaina Griffiths" style={{ display: 'block', width: '100%', height: 216, objectFit: 'cover', objectPosition: 'center 20%', filter: 'contrast(1.02)' }}/>
          <div style={{ textAlign: 'center', marginTop: 12, fontFamily: "'Tangerine',cursive", fontWeight: 700, fontSize: 26, lineHeight: 1, color: '#3a332b' }}>
            Alaina · UH '26
          </div>
        </div>
      </div>

      {/* lily — bottom right */}
      <Lily style={{ position: 'absolute', bottom: -70, right: -10, width: 190, opacity: 0.87 }}/>
    </motion.div>
  )
}

// ── ABOUT ─────────────────────────────────────────────────────────────────────

function AboutTab() {
  const bg = [
    { title: 'B.S. Nutritional Sciences', sub: 'University of Houston · 2026' },
    { title: 'EMT', sub: 'Global Medical Response (AMR)' },
    { title: 'AI Intern', sub: 'Beehive Investments' },
    { title: 'Tutor', sub: 'Hashim Learning Center' },
    { title: 'Greeter', sub: 'Hillstone Restaurant Group' },
  ]
  const roles = ['Solutions Engineer', 'Forward Deployed Engineer', 'Claude Corps Fellowship', 'AI Engineer']

  return (
    <motion.div key="about" {...pageAnim} style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* header */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 18, flexShrink: 0 }}>
        <span style={{ fontFamily: "'Tangerine',cursive", fontWeight: 700, fontSize: 58, lineHeight: .7, color: 'var(--accent)' }}>About</span>
        <span style={{ fontFamily: "'Mulish',sans-serif", fontStyle: 'italic', fontSize: 17, color: 'var(--muted)' }}>· me, the builder.</span>
        <span style={{ flex: 1, height: 1, background: 'var(--line)', alignSelf: 'center', display: 'block' }}/>
      </div>

      {/* two-column body */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', gap: 44, overflow: 'hidden' }}>

        {/* left: bio */}
        <div style={{ flex: '0 0 57%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <h3 style={{ margin: '0 0 8px', fontFamily: "'Mulish',sans-serif", fontWeight: 600, fontSize: 11, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--accent)', flexShrink: 0 }}>Bio</h3>
          <p style={{ margin: '0 0 13px', fontFamily: "'Mulish',sans-serif", fontWeight: 300, fontSize: 13, lineHeight: 1.72, letterSpacing: '.004em', color: '#2a2520', flexShrink: 0 }}>
            Before I learned to build software, I learned to read people. As a college student figuring out adulthood, I found myself in a variety of roles. Every profession, from EMT shifts to restaurant floors to tutoring sessions, is about determining what someone truly needs and acting quickly to meet them there.
          </p>
          <p style={{ margin: 0, fontFamily: "'Mulish',sans-serif", fontWeight: 300, fontSize: 13, lineHeight: 1.72, letterSpacing: '.004em', color: '#2a2520', flexShrink: 0 }}>
            While obtaining my Nutrition degree at the University of Houston, the development of AI was immediately apparent. My curiosity taught me how to prompt, build, learn, and develop. I discovered a field with powerful potential, and the only restriction was my creativity. The projects all addressed a genuine need of mine or my friends — a website for a friend with a lovely small business idea, a recipe app because I kept emailing myself grocery receipts and forgetting what to cook, a financial research tool because I wanted to know what credible analysts were really saying.
          </p>
        </div>

        {/* right: background + looking for */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 22, overflow: 'hidden' }}>
          <div style={{ flexShrink: 0 }}>
            <h3 style={{ margin: '0 0 12px', fontFamily: "'Mulish',sans-serif", fontWeight: 600, fontSize: 11, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--accent)' }}>Background</h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {bg.map(({ title, sub }) => (
                <li key={title} style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <span style={{ fontFamily: "'Mulish',sans-serif", fontSize: 14.5, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.2 }}>{title}</span>
                  <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{sub}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ flexShrink: 0 }}>
            <h3 style={{ margin: '0 0 10px', fontFamily: "'Mulish',sans-serif", fontWeight: 600, fontSize: 11, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--accent)' }}>Currently looking for</h3>
            <ul style={{ listStyle: 'none', margin: '0 0 12px', padding: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
              {roles.map(r => (
                <li key={r} style={{ fontFamily: "'Mulish',sans-serif", fontWeight: 300, fontSize: 14, letterSpacing: '.004em', color: '#2a2520', display: 'flex', gap: 8, alignItems: 'baseline' }}>
                  <span style={{ color: 'var(--accent)', flexShrink: 0 }}>·</span>{r}
                </li>
              ))}
            </ul>
            <p style={{ margin: 0, fontFamily: "'Mulish',sans-serif", fontWeight: 300, fontSize: 13, lineHeight: 1.6, color: '#2a2520' }}>
              Open to relocation, with a preference for{' '}
              <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>San Francisco</strong>{' '}
              &amp; <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>Chicago</strong>.
            </p>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--line)', fontSize: 12.5, display: 'flex', flexWrap: 'wrap', gap: '4px 14px', flexShrink: 0 }}>
            <a href="https://www.linkedin.com/in/alaina-griffiths" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', textDecoration: 'none', borderBottom: '1px solid var(--accent)' }}>LinkedIn</a>
            <span style={{ color: 'var(--line)' }}>/</span>
            <a href="mailto:alainagriffiths01@gmail.com" style={{ color: 'var(--ink)', textDecoration: 'none', borderBottom: '1px solid var(--accent)' }}>alainagriffiths01@gmail.com</a>
            <span style={{ color: 'var(--line)' }}>/</span>
            <span style={{ color: 'var(--muted)' }}>Résumé on request</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ── WORK ──────────────────────────────────────────────────────────────────────

function WorkCard({ num, title, desc, tags, github, demo, live, inProgress }) {
  return (
    <div style={{
      display: 'flex', gap: 14, overflow: 'hidden',
      background: inProgress ? 'rgba(139,115,85,.04)' : 'var(--paper2)',
      border: inProgress ? '1.5px dashed var(--accent)' : '1px solid var(--line)',
      borderRadius: 10, padding: 14,
      boxShadow: inProgress ? 'none' : '0 4px 14px -10px rgba(60,50,38,.5)',
    }}>
      <ImgSlot/>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 5, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600, fontFamily: "'Mulish',sans-serif", flexShrink: 0 }}>{num}</span>
          {inProgress && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 10, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--accent)', flexShrink: 0 }}>
              <Dot glow="rgba(139,115,85,.18)"/>In Progress
            </span>
          )}
          <h3 style={{ margin: 0, fontFamily: "'Mulish',sans-serif", fontWeight: 700, fontSize: 17, color: 'var(--ink)', lineHeight: 1.1 }}>{title}</h3>
        </div>
        <p style={{
          margin: '0 0 6px', fontFamily: "'Mulish',sans-serif", fontWeight: 300,
          fontSize: 12, lineHeight: 1.55, color: '#2a2520',
          overflow: 'hidden', display: '-webkit-box',
          WebkitLineClamp: 3, WebkitBoxOrient: 'vertical',
        }}>{desc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 'auto' }}>
          {tags.map(t => <Tag key={t} label={t}/>)}
        </div>
        {(github || demo || live) && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 7 }}>
            {live   && <Btn href={live}   label="Live Site"/>}
            {demo   && <Btn href={demo}   label="Live Demo"/>}
            {github && <Btn href={github} label="GitHub" filled/>}
          </div>
        )}
      </div>
    </div>
  )
}

function WorkTab() {
  const projects = [
    { num: '01', title: 'Financial Analyst RAG Tool', desc: 'A retrieval-augmented research tool that surfaces what credible analysts are actually saying, so research starts from signal, not noise. Ask a question, get sourced answers pulled from real analyst coverage.', tags: ['Python', 'RAG', 'API Implementation'], github: 'https://github.com/alaina6236/rag-investor' },
    { num: '02', title: 'Fridge Chef', desc: "A recipe app born from emailing myself grocery receipts and forgetting what I meant to cook. Track what's actually in your kitchen and turn it into something to make — no more guessing, no more waste.", tags: ['Claude Code', 'Python', 'APIs'], demo: 'https://fridge-chef-demo.vercel.app', github: 'https://github.com/alaina6236/fridge-chef' },
    { num: '03', title: 'Better Planet', desc: 'A friend had a lovely small plant-business idea but no way to bring it online. I built the storefront that gave it a home on the web — design, build, and deploy.', tags: ['Vercel', 'GitHub', 'Web'], live: 'https://better-planet-inspo-site.vercel.app' },
    { num: '04', title: 'Intake & Triage for Nonprofits', desc: 'A lightweight intake and triage workflow tool for small nonprofits — helping one person manage unstructured inbound requests, summarize context, and respond at scale without burning out.', tags: ['Claude API', 'Python'], inProgress: true },
  ]
  return (
    <motion.div key="work" {...pageAnim} style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ flexShrink: 0, marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 6 }}>
          <span style={{ fontFamily: "'Tangerine',cursive", fontWeight: 700, fontSize: 58, lineHeight: .7, color: 'var(--accent)' }}>Selected Work</span>
          <span style={{ flex: 1, height: 1, background: 'var(--line)', alignSelf: 'center', display: 'block' }}/>
        </div>
        <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)' }}>
          Every project came from the intent to help others or to further my own knowledge. Built with{' '}
          <span style={{ color: 'var(--ink)' }}>Claude Code, API implementation, GitHub &amp; Vercel.</span>
        </p>
      </div>
      <div style={{
        flex: 1, minHeight: 0,
        display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 12,
        overflow: 'hidden',
      }}>
        {projects.map(p => <WorkCard key={p.num} {...p}/>)}
      </div>
    </motion.div>
  )
}

// ── CONTACT ───────────────────────────────────────────────────────────────────

function ContactTab() {
  return (
    <motion.div key="contact" {...pageAnim} style={{ height: '100%', display: 'flex', gap: 0, alignItems: 'flex-start', overflow: 'hidden', position: 'relative' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600, marginBottom: 10 }}>
          Let's build something
        </div>
        <h2 style={{ margin: '0 0 14px', fontFamily: "'Tangerine',cursive", fontWeight: 700, fontSize: 'clamp(68px,9vw,108px)', lineHeight: .82, color: 'var(--ink)' }}>
          Get in touch
        </h2>
        <p style={{ margin: '0 0 22px', fontFamily: "'Mulish',sans-serif", fontStyle: 'italic', fontSize: 18, color: 'var(--muted)', maxWidth: '38ch', lineHeight: 1.5 }}>
          Open to work and open to relocation, with a soft spot for San Francisco &amp; Chicago.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 30 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 11, fontWeight: 700, letterSpacing: '.06em', padding: '7px 15px', borderRadius: 999, background: 'var(--ink)', color: 'var(--paper)' }}>
            <Dot color="#9cc49a" glow="rgba(156,196,154,.25)"/>Open to Work
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: 11, fontWeight: 700, letterSpacing: '.06em', padding: '7px 15px', borderRadius: 999, border: '1.5px solid var(--ink)', color: 'var(--ink)' }}>
            Open to Relocation
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: 11, fontWeight: 700, letterSpacing: '.06em', padding: '7px 15px', borderRadius: 999, border: '1.5px solid var(--line)', color: 'var(--muted)' }}>
            SF · Chicago
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 500 }}>
          {[
            { label: 'Email', value: 'alainagriffiths01@gmail.com', href: 'mailto:alainagriffiths01@gmail.com' },
            { label: 'LinkedIn', value: '/in/alaina-griffiths', href: 'https://www.linkedin.com/in/alaina-griffiths', external: true },
          ].map(({ label, value, href, external }) => (
            <a key={label} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 20, padding: '14px 4px', borderBottom: '1px solid var(--line)', textDecoration: 'none', color: 'var(--ink)' }}>
              <span style={{ fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--muted)', flexShrink: 0 }}>{label}</span>
              <span style={{ fontFamily: "'Mulish',sans-serif", fontWeight: 300, fontSize: 20, color: '#2a2520' }}>{value}</span>
            </a>
          ))}
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 20, padding: '14px 4px', borderBottom: '1px solid var(--line)' }}>
            <span style={{ fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--muted)', flexShrink: 0 }}>Résumé</span>
            <span style={{ fontFamily: "'Mulish',sans-serif", fontWeight: 300, fontSize: 20, color: 'var(--muted)' }}>Available on request</span>
          </div>
        </div>
      </div>

      {/* lily — top right */}
      <Lily style={{ width: 168, flexShrink: 0, marginTop: -20, marginRight: -10, opacity: 0.86, transform: 'rotate(14deg)' }}/>
    </motion.div>
  )
}

// ── ROOT ──────────────────────────────────────────────────────────────────────

const TABS = [
  { id: 'cover',   num: '00', label: 'Cover'   },
  { id: 'about',   num: '01', label: 'About'   },
  { id: 'work',    num: '02', label: 'Work'    },
  { id: 'contact', num: '03', label: 'Contact' },
]

const CSS_VARS = {
  '--ink':    '#211c18',
  '--paper':  '#f6f1ea',
  '--paper2': '#efe7da',
  '--accent': '#8B7355',
  '--muted':  '#8a7f70',
  '--line':   '#ddd3c4',
}

export default function App() {
  const [tab, setTab] = useState('cover')
  return (
    <div style={{
      height: '100vh', width: '100%', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px 24px 20px',
      background: 'radial-gradient(120% 120% at 50% 18%, #d2cabb 0%, #c2b9a8 55%, #b3a994 100%)',
      fontFamily: "'Mulish', system-ui, sans-serif",
      boxSizing: 'border-box',
    }}>
      <div style={{ position: 'relative', width: '100%', maxWidth: 1180, height: '100%', display: 'flex', flexDirection: 'column' }}>

        {/* tab strip */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, paddingLeft: 46, flexShrink: 0, position: 'relative', zIndex: 5 }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              fontFamily: "'Mulish',sans-serif", fontSize: 11, fontWeight: 700,
              letterSpacing: '.16em', textTransform: 'uppercase',
              border: 'none', cursor: 'pointer',
              padding: '11px 22px 14px', borderRadius: '10px 10px 0 0',
              transition: 'transform .25s ease, background .25s ease, color .25s ease',
              background: tab === t.id ? '#f6f1ea' : '#cabfae',
              color:      tab === t.id ? '#211c18' : '#7a6f60',
              transform:  tab === t.id ? 'translateY(0)' : 'translateY(7px)',
              boxShadow:  tab === t.id ? '0 -3px 10px -4px rgba(60,50,38,.25)' : 'none',
            }}>
              <span style={{ opacity: .5, fontWeight: 500, marginRight: 7 }}>{t.num}</span>{t.label}
            </button>
          ))}
        </div>

        {/* binder */}
        <div style={{
          ...CSS_VARS,
          flex: 1, minHeight: 0,
          position: 'relative', background: 'var(--paper)',
          borderRadius: '4px 16px 16px 16px',
          boxShadow: '0 30px 60px -20px rgba(60,50,38,.45), 0 10px 24px -12px rgba(60,50,38,.3)',
          overflow: 'hidden',
        }}>
          {/* paper texture */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1, background: 'repeating-linear-gradient(0deg, rgba(120,100,70,.018) 0px, rgba(120,100,70,.018) 1px, transparent 1px, transparent 28px)' }}/>

          {/* ring column */}
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 46, zIndex: 2, background: 'linear-gradient(90deg, #e8dfce 0%, #f1e9da 70%, var(--paper) 100%)', borderRight: '1px solid var(--line)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 54 }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ width: 18, height: 18, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fff, #b7ad99 70%, #8f846f)', boxShadow: 'inset 0 1px 2px rgba(255,255,255,.6), 0 1px 2px rgba(0,0,0,.25)' }}/>
            ))}
          </div>

          {/* page content */}
          <div style={{ position: 'relative', zIndex: 3, height: '100%', padding: '38px 48px 34px 88px', boxSizing: 'border-box', overflow: 'hidden' }}>
            <AnimatePresence mode="wait">
              {tab === 'cover'   && <CoverTab/>}
              {tab === 'about'   && <AboutTab/>}
              {tab === 'work'    && <WorkTab/>}
              {tab === 'contact' && <ContactTab/>}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
