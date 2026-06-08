import { useState, useRef, useEffect } from 'react'

const T = {
  primaryGreen: '#6B8F71',
  darkGreen: '#3D5C47',
  accentColor: '#8B7BA8',
  heroStyle: 'gradient',
  headline: 'Your customers deserve more than a paper punch card.',
  subheadline: 'Give your business a branded digital loyalty program — no app, no developer, live in minutes.',
  cardRadius: '14',
}

function Icon({ name, size = 22, color = 'currentColor' }) {
  const paths = {
    qr: 'M3 3h7v7H3V3zm2 2v3h3V5H5zm7-2h7v7h-7V3zm2 2v3h3V5h-3zm-9 7h7v7H3v-7zm2 2v3h3v-3H5zm9 0h2v2h-2v-2zm2 2h2v2h-2v-2zm-2 2h2v2h-2v-2zm2 2h2v2h-2v-2zm-2-6h2v2h-2v-2zm4-2h2v2h-2v-2zm0 4h2v2h-2v-2z',
    phone: 'M6.5 1A1.5 1.5 0 005 2.5v19A1.5 1.5 0 006.5 23h11a1.5 1.5 0 001.5-1.5v-19A1.5 1.5 0 0017.5 1h-11zm0 1.5h11a.5.5 0 01.5.5v1h-12v-1a.5.5 0 01.5-.5zM6 5h12v14H6V5zm0 15h12v1.5a.5.5 0 01-.5.5h-11a.5.5 0 01-.5-.5V20zm5 .5h2a.5.5 0 010 1h-2a.5.5 0 010-1z',
    check: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    star: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    brand: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zm10 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1v-2zm0 6a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1v-2z',
    noapp: 'M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7zm-1 14v-1h2v1h-2zm0-3v-2.07c-1.17-.41-2-1.51-2-2.93 0-1.65 1.35-3 3-3s3 1.35 3 3c0 1.42-.83 2.52-2 2.93V13h-2z',
    globe: 'M12 2a10 10 0 100 20A10 10 0 0012 2zm-1 17.93V18a1 1 0 00-1-1H8a2 2 0 01-2-2v-1l-2.07-.62A8.01 8.01 0 014 12c0-.68.09-1.33.24-1.96L6 11v1a2 2 0 002 2h1v1a2 2 0 002 2v2.93zm6.9-5.54A7.99 7.99 0 0120 12c0-.59-.07-1.16-.18-1.72L18 12h-2a2 2 0 00-2 2v1a1 1 0 001 1h1.22c-.58.87-1.32 1.62-2.22 2.2V16a2 2 0 00-2-2v-1.07l1.63-1.63a1 1 0 00.27-.46l.5-2A1 1 0 0015 8h-3.27l-.9-1.8A7.98 7.98 0 0112 6c2.39 0 4.53 1.04 6 2.67V10a2 2 0 00-2 2v.39z',
    dashboard: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
    chart: 'M3 3v18h18M7 16l4-4 4 4 4-6',
    lang: 'M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z',
    menu: 'M3 6h18M3 12h18M3 18h18',
    x: 'M18 6L6 18M6 6l12 12',
    arrow: 'M5 12h14M12 5l7 7-7 7',
  }
  const p = paths[name]
  if (!p) return null
  const isPolyline = ['menu', 'x', 'arrow', 'chart', 'check'].includes(name)
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      fill={isPolyline ? 'none' : color}
      stroke={isPolyline ? color : 'none'}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={p} />
    </svg>
  )
}

function PhoneMockup() {
  const stamps = [1,2,3,4,5,6,7,8,9,10]
  return (
    <div style={{
      width: 264, height: 538, borderRadius: 48, padding: 11,
      background: 'linear-gradient(135deg, #4a4a52 0%, #1d1d24 24%, #2c2c34 50%, #15151b 76%, #3a3a42 100%)',
      boxShadow: '0 50px 90px rgba(0,0,0,0.32), 0 16px 36px rgba(0,0,0,0.22), inset 0 0 0 1.5px rgba(255,255,255,0.10), inset 0 2px 2px rgba(255,255,255,0.16), inset 0 -2px 3px rgba(0,0,0,0.4)',
      position: 'relative', flexShrink: 0,
    }}>
      <div style={{ position: 'absolute', left: -3, top: 112, width: 3, height: 30, borderRadius: '3px 0 0 3px', background: 'linear-gradient(90deg, #3a3a42, #14141a)' }} />
      <div style={{ position: 'absolute', left: -3, top: 156, width: 3, height: 48, borderRadius: '3px 0 0 3px', background: 'linear-gradient(90deg, #3a3a42, #14141a)' }} />
      <div style={{ position: 'absolute', left: -3, top: 212, width: 3, height: 48, borderRadius: '3px 0 0 3px', background: 'linear-gradient(90deg, #3a3a42, #14141a)' }} />
      <div style={{ position: 'absolute', right: -3, top: 180, width: 3, height: 74, borderRadius: '0 3px 3px 0', background: 'linear-gradient(270deg, #3a3a42, #14141a)' }} />
      <div style={{ background: '#F5F7F4', borderRadius: 38, height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.5)' }}>
        <div style={{ position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)', width: 86, height: 25, background: '#08080c', borderRadius: 14, zIndex: 6, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 9, gap: 6 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #2a3a4a, #06060a)', boxShadow: 'inset 0 0 0 1px rgba(80,120,160,0.3)' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 20px 5px', position: 'relative', zIndex: 4 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#111315', letterSpacing: -0.2, fontVariantNumeric: 'tabular-nums' }}>9:41</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <svg width="16" height="11" viewBox="0 0 16 11" fill="#111315"><rect x="0" y="7" width="2.5" height="4" rx="0.6"/><rect x="4" y="5" width="2.5" height="6" rx="0.6"/><rect x="8" y="2.5" width="2.5" height="8.5" rx="0.6"/><rect x="12" y="0" width="2.5" height="11" rx="0.6"/></svg>
            <svg width="15" height="11" viewBox="0 0 15 11" fill="#111315"><path d="M7.5 2.2c2.3 0 4.4.9 6 2.3l-1.3 1.5A6.7 6.7 0 007.5 4.2 6.7 6.7 0 002.8 6L1.5 4.5A8.7 8.7 0 017.5 2.2zM7.5 5.6c1.3 0 2.5.5 3.4 1.3L9.6 8.4a3.3 3.3 0 00-4.2 0L4 6.9a5.3 5.3 0 013.5-1.3zM7.5 8.4c.6 0 1.1.2 1.5.6l-1.5 1.7-1.5-1.7c.4-.4.9-.6 1.5-.6z"/></svg>
            <div style={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <div style={{ width: 22, height: 11, borderRadius: 3, border: '1.2px solid rgba(17,19,21,0.4)', padding: 1.5, display: 'flex', alignItems: 'center' }}>
                <div style={{ width: '78%', height: '100%', borderRadius: 1.5, background: '#111315' }} />
              </div>
              <div style={{ width: 1.5, height: 4, borderRadius: 1, background: 'rgba(17,19,21,0.4)' }} />
            </div>
          </div>
        </div>
        <div style={{ background: T.darkGreen, padding: '10px 16px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 18, height: 18, borderRadius: 5, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontSize: 10, fontWeight: 800 }}>L</span>
            </div>
            <span style={{ color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>LOYALTIX</span>
          </div>
          <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
            {[0,1,2].map(i => <div key={i} style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(255,255,255,0.9)' }} />)}
          </div>
        </div>
        <div style={{ flex: 1, padding: '12px 12px 8px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: T.primaryGreen, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 18 }}>☕</span>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: T.darkGreen }}>Baraka Coffee</div>
              <div style={{ fontSize: 9, color: '#888', marginTop: 1 }}>Loyalty Rewards Card</div>
            </div>
            <div style={{ marginLeft: 'auto', background: '#E8F0E8', borderRadius: 6, padding: '2px 7px' }}>
              <span style={{ fontSize: 8, color: T.darkGreen, fontWeight: 600 }}>7 / 10</span>
            </div>
          </div>
          <div style={{ background: '#fff', borderRadius: 12, padding: '10px 12px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 9, fontWeight: 600, color: '#888', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>Collect 10 stamps — get a free coffee</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
              {stamps.map(i => (
                <div key={i} style={{
                  width: '100%', aspectRatio: '1', borderRadius: 8,
                  background: i <= 7 ? T.primaryGreen : '#F0F0F0',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: i <= 7 ? `0 2px 6px ${T.primaryGreen}55` : 'none',
                }}>
                  {i <= 7 && <span style={{ fontSize: 12 }}>☕</span>}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 8, fontSize: 8, color: '#aaa', textAlign: 'center' }}>3 more stamps until your free coffee!</div>
          </div>
          <div style={{ background: '#fff', borderRadius: 12, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
            <div style={{ width: 44, height: 44, background: '#111315', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="32" height="32" viewBox="0 0 32 32">
                <rect x="2" y="2" width="12" height="12" rx="2" fill="white"/><rect x="4" y="4" width="8" height="8" rx="1" fill="#111315"/><rect x="6" y="6" width="4" height="4" rx="0.5" fill="white"/>
                <rect x="18" y="2" width="12" height="12" rx="2" fill="white"/><rect x="20" y="4" width="8" height="8" rx="1" fill="#111315"/><rect x="22" y="6" width="4" height="4" rx="0.5" fill="white"/>
                <rect x="2" y="18" width="12" height="12" rx="2" fill="white"/><rect x="4" y="20" width="8" height="8" rx="1" fill="#111315"/><rect x="6" y="22" width="4" height="4" rx="0.5" fill="white"/>
                <rect x="18" y="18" width="4" height="4" fill="white"/><rect x="24" y="18" width="6" height="4" fill="white"/><rect x="18" y="24" width="6" height="6" fill="white"/><rect x="26" y="24" width="4" height="4" fill="white"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 9, fontWeight: 600, color: '#111' }}>Scan to collect your stamp</div>
              <div style={{ fontSize: 8, color: '#aaa', marginTop: 2 }}>No app download needed</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 7, paddingTop: 2 }}>
          <div style={{ width: 110, height: 4.5, borderRadius: 3, background: 'rgba(17,19,21,0.28)' }} />
        </div>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 38, pointerEvents: 'none', background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 30%, rgba(255,255,255,0) 100%)' }} />
      </div>
    </div>
  )
}

function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const mouse = useRef({ x: -100, y: -100 })
  const ring = useRef({ x: -100, y: -100 })
  const hovered = useRef(false)
  const rafRef = useRef(null)

  useEffect(() => {
    const onMove = (e) => { mouse.current = { x: e.clientX, y: e.clientY } }
    const onEnter = (e) => { if (e.target.closest('a, button, [role="button"]')) hovered.current = true }
    const onLeave = (e) => { if (e.target.closest('a, button, [role="button"]')) hovered.current = false }
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)
    const lerp = (a, b, t) => a + (b - a) * t
    const tick = () => {
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.5)
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.5)
      if (dotRef.current) dotRef.current.style.transform = `translate(${mouse.current.x}px, ${mouse.current.y}px) translate(-50%, -50%)`
      if (ringRef.current) {
        const scale = hovered.current ? 1.8 : 1
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%) scale(${scale})`
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>
      <div ref={dotRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: 99999, width: 8, height: 8, borderRadius: '50%', background: T.darkGreen, pointerEvents: 'none', willChange: 'transform' }} />
      <div ref={ringRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: 99998, width: 36, height: 36, borderRadius: '50%', border: `2px solid ${T.primaryGreen}`, pointerEvents: 'none', willChange: 'transform', transition: 'transform 0.15s ease' }} />
    </>
  )
}

function Navbar({ mobileOpen, setMobileOpen }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const links = ['How it Works', 'Features', 'Pricing', 'Contact']
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(245,247,244,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(107,143,113,0.15)' : 'none',
      transition: 'all 0.3s',
      padding: '0 max(24px, calc((100% - 1200px) / 2))',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', height: 68, gap: 40 }}>
        <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: T.primaryGreen, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontSize: 16, fontWeight: 800 }}>L</span>
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, color: T.darkGreen, letterSpacing: -0.5 }}>Loyaltix</span>
        </a>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="nav-links">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, '-')}`}
              style={{ color: '#111315', fontSize: 14.5, fontWeight: 500, textDecoration: 'none', opacity: 0.75, transition: 'opacity 0.2s' }}
              onMouseEnter={e => e.target.style.opacity = 1}
              onMouseLeave={e => e.target.style.opacity = 0.75}>{l}</a>
          ))}
          <a href="#pricing" style={{
            background: T.primaryGreen, color: '#fff', padding: '9px 20px',
            borderRadius: 10, fontSize: 14, fontWeight: 600, textDecoration: 'none',
            boxShadow: `0 2px 12px ${T.primaryGreen}44`, transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.target.style.background = T.darkGreen; e.target.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.target.style.background = T.primaryGreen; e.target.style.transform = 'none' }}>
            Get Started
          </a>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 4 }} className="mobile-menu-btn">
          <Icon name={mobileOpen ? 'x' : 'menu'} color={T.darkGreen} size={24} />
        </button>
      </div>
      {mobileOpen && (
        <div style={{ background: '#F5F7F4', padding: '16px 0 24px', borderTop: '1px solid rgba(107,143,113,0.12)' }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, '-')}`} onClick={() => setMobileOpen(false)}
              style={{ display: 'block', padding: '12px 0', fontSize: 16, fontWeight: 500, color: '#111315', textDecoration: 'none' }}>{l}</a>
          ))}
          <a href="#pricing" onClick={() => setMobileOpen(false)} style={{ display: 'inline-block', marginTop: 12, background: T.primaryGreen, color: '#fff', padding: '11px 24px', borderRadius: 10, fontSize: 15, fontWeight: 600, textDecoration: 'none' }}>
            Get Started
          </a>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #E8F0E8 0%, #F5F7F4 55%, #ede8f5 100%)',
      display: 'flex', alignItems: 'center',
      padding: '100px max(24px, calc((100% - 1200px) / 2)) 80px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: '10%', left: '-5%', width: 400, height: 400, borderRadius: '50%', background: `${T.primaryGreen}18`, filter: 'blur(80px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: 300, height: 300, borderRadius: '50%', background: `${T.accentColor}18`, filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 80, width: '100%', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 440px', maxWidth: 580 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: `${T.accentColor}18`, border: `1px solid ${T.accentColor}30`, borderRadius: 100, padding: '5px 14px 5px 8px', marginBottom: 28 }}>
            <div style={{ background: T.accentColor, borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 10, color: '#fff', fontWeight: 700 }}>✦</span>
            </div>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: T.accentColor, letterSpacing: 0.3 }}>No app download required</span>
          </div>
          <h1 style={{ fontSize: 'clamp(32px, 4.5vw, 54px)', fontWeight: 900, lineHeight: 1.1, color: T.darkGreen, letterSpacing: -1.5, marginBottom: 20 }}>
            {T.headline}
          </h1>
          <p style={{ fontSize: 'clamp(16px, 1.8vw, 19px)', color: '#404840', lineHeight: 1.65, marginBottom: 36, maxWidth: 500 }}>
            {T.subheadline}
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a href="#pricing" style={{
              background: T.primaryGreen, color: '#fff', padding: '14px 28px', borderRadius: 12, fontSize: 16, fontWeight: 700,
              textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
              boxShadow: `0 4px 20px ${T.primaryGreen}55`, transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = T.darkGreen; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 28px ${T.primaryGreen}66` }}
              onMouseLeave={e => { e.currentTarget.style.background = T.primaryGreen; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = `0 4px 20px ${T.primaryGreen}55` }}>
              Start Free Trial <Icon name="arrow" size={18} color="#fff" />
            </a>
            <a href="#how-it-works" style={{
              background: 'transparent', color: T.darkGreen, padding: '14px 28px', borderRadius: 12, fontSize: 16, fontWeight: 600,
              textDecoration: 'none', border: `2px solid ${T.primaryGreen}66`, transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = `${T.primaryGreen}12`; e.currentTarget.style.borderColor = T.primaryGreen }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = `${T.primaryGreen}66` }}>
              See How It Works
            </a>
          </div>
          <div style={{ marginTop: 36, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {['No credit card', 'Free 14-day trial', 'Cancel anytime'].map(t => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#607060' }}>
                <div style={{ width: 16, height: 16, borderRadius: '50%', background: `${T.primaryGreen}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="check" size={11} color={T.primaryGreen} />
                </div>
                {t}
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: '1 1 260px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <PhoneMockup />
            <div style={{ position: 'absolute', top: -16, right: -24, background: '#fff', borderRadius: 12, padding: '8px 14px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: '#E8F0E8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 14 }}>🎉</span>
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#111' }}>Reward unlocked!</div>
                <div style={{ fontSize: 9, color: '#888' }}>Free coffee earned</div>
              </div>
            </div>
            <div style={{ position: 'absolute', bottom: 60, left: -32, background: '#fff', borderRadius: 12, padding: '8px 14px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 0 3px #4ade8044' }} />
              <div style={{ fontSize: 10, fontWeight: 600, color: '#111' }}>Stamp collected ✓</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SocialProof() {
  const stats = [
    { value: '500+', label: 'Vendors live' },
    { value: '0', label: 'App downloads required' },
    { value: '5 min', label: 'Average setup time' },
    { value: '3 countries', label: 'Iraq · UAE · UK' },
  ]
  return (
    <section style={{ background: T.darkGreen, padding: '28px max(24px, calc((100% - 1200px) / 2))' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap', justifyContent: 'space-between' }}>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: 400, maxWidth: 280 }}>
          Trusted by cafes, restaurants, and shops across the Middle East and UK
        </p>
        <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
          {stats.map(s => (
            <div key={s.value} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { num: '01', icon: 'qr', title: 'Print your QR stand', desc: 'We generate a unique QR code for your business. Print it, frame it, and put it on your counter — done.' },
    { num: '02', icon: 'phone', title: 'Customer scans — no download', desc: 'Your customer scans the QR code with their phone camera. A loyalty card opens instantly in their browser. No app, no friction.' },
    { num: '03', icon: 'star', title: 'Stamps collect automatically', desc: 'Every visit adds a stamp. When the card is complete, the customer gets their reward — automatically notified.' },
  ]
  return (
    <section id="how-it-works" style={{ padding: '100px max(24px, calc((100% - 1200px) / 2))', background: '#F5F7F4' }}>
      <div style={{ textAlign: 'center', marginBottom: 64 }}>
        <div style={{ display: 'inline-block', background: `${T.primaryGreen}18`, color: T.primaryGreen, fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', padding: '5px 14px', borderRadius: 100, marginBottom: 16 }}>
          How It Works
        </div>
        <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', fontWeight: 800, color: T.darkGreen, letterSpacing: -1, marginBottom: 14 }}>
          Live in three simple steps
        </h2>
        <p style={{ fontSize: 17, color: '#607060', maxWidth: 480, margin: '0 auto' }}>
          No developer. No complicated setup. Just a QR code and happy customers.
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
        {steps.map((s, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: `${T.cardRadius}px`, padding: '36px 32px',
            boxShadow: '0 2px 16px rgba(0,0,0,0.05)', border: '1px solid rgba(107,143,113,0.1)',
            position: 'relative', overflow: 'hidden', transition: 'all 0.25s',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.1)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.05)' }}>
            <div style={{ position: 'absolute', top: 20, right: 24, fontSize: 52, fontWeight: 900, color: `${T.primaryGreen}12`, lineHeight: 1, userSelect: 'none' }}>{s.num}</div>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: `${T.primaryGreen}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
              <Icon name={s.icon} size={24} color={T.primaryGreen} />
            </div>
            <h3 style={{ fontSize: 19, fontWeight: 700, color: T.darkGreen, marginBottom: 10 }}>{s.title}</h3>
            <p style={{ fontSize: 15, color: '#607060', lineHeight: 1.65 }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Features() {
  const feats = [
    { icon: 'brand', title: 'Your brand, not ours', desc: 'White-label from day one. Your logo, your colors, your name. Customers never see "Loyaltix".' },
    { icon: 'noapp', title: 'No app download required', desc: 'Works in any phone browser. Nothing to install. Customers love how easy it is.' },
    { icon: 'globe', title: 'Works on any phone', desc: 'iOS, Android, or anything with a browser. No compatibility headaches, ever.' },
    { icon: 'dashboard', title: 'Stamp tracking dashboard', desc: 'See every customer, every stamp, every visit — in a clean, simple dashboard made for busy shop owners.' },
    { icon: 'chart', title: 'Analytics and insights', desc: 'Track your best customers, busiest hours, and campaign performance at a glance.' },
    { icon: 'lang', title: 'Arabic and English support', desc: 'Full right-to-left Arabic UI. Perfect for your customers across Iraq, UAE, and Saudi Arabia.' },
  ]
  return (
    <section id="features" style={{ padding: '100px max(24px, calc((100% - 1200px) / 2))', background: '#E8F0E8' }}>
      <div style={{ textAlign: 'center', marginBottom: 64 }}>
        <div style={{ display: 'inline-block', background: `${T.primaryGreen}28`, color: T.primaryGreen, fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', padding: '5px 14px', borderRadius: 100, marginBottom: 16 }}>
          Features
        </div>
        <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', fontWeight: 800, color: T.darkGreen, letterSpacing: -1 }}>
          Everything you need. Nothing you don't.
        </h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
        {feats.map((f, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: `${T.cardRadius}px`, padding: '28px 28px',
            boxShadow: '0 1px 8px rgba(0,0,0,0.04)', border: '1px solid rgba(107,143,113,0.08)', transition: 'all 0.25s',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.09)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 1px 8px rgba(0,0,0,0.04)' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: `${T.primaryGreen}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <Icon name={f.icon} size={22} color={T.primaryGreen} />
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: T.darkGreen, marginBottom: 8 }}>{f.title}</h3>
            <p style={{ fontSize: 14.5, color: '#607060', lineHeight: 1.6 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Mockup() {
  return (
    <section style={{ padding: '100px max(24px, calc((100% - 1200px) / 2))', background: '#F5F7F4', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 80, flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 320px' }}>
          <div style={{ display: 'inline-block', background: `${T.accentColor}18`, color: T.accentColor, fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', padding: '5px 14px', borderRadius: 100, marginBottom: 20 }}>
            How it looks
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', fontWeight: 800, color: T.darkGreen, letterSpacing: -1, marginBottom: 20 }}>
            Your customers will love it
          </h2>
          <p style={{ fontSize: 17, color: '#607060', lineHeight: 1.7, marginBottom: 32 }}>
            Clean, fast, and completely branded to your business. Your loyalty card opens in seconds — no downloads, no passwords, no confusion.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              ['🎨', 'Fully branded with your logo and colors'],
              ['⚡', 'Opens in under 2 seconds on any phone'],
              ['🌍', 'Works in Arabic and English'],
              ['🔒', 'Customer data stays yours — always'],
            ].map(([icon, text]) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: '#E8F0E8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>
                  {icon}
                </div>
                <span style={{ fontSize: 15, color: '#404840', fontWeight: 500 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: '1 1 260px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative' }}>
            <PhoneMockup />
            <div style={{ position: 'absolute', inset: 0, borderRadius: 36, background: `linear-gradient(to top, ${T.primaryGreen}22, transparent)`, pointerEvents: 'none' }} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const plans = [
    {
      name: 'Basic', price: '$29', period: '/mo',
      desc: 'Perfect for a single shop just getting started.',
      features: ['1 venue', 'Unlimited stamps', 'Branded card', 'Email support'],
      cta: 'Start Free Trial', highlight: false,
    },
    {
      name: 'Pro', price: '$69', period: '/mo',
      desc: 'For growing businesses who want more control.',
      features: ['Up to 5 venues', 'Analytics dashboard', 'Custom rewards', 'Priority support', 'Arabic + English'],
      cta: 'Start Free Trial', highlight: true,
    },
    {
      name: 'Enterprise', price: 'Custom', period: '',
      desc: 'For operators and resellers managing many clients.',
      features: ['Unlimited venues', 'White-label operator portal', 'API access', 'Dedicated manager', 'Custom integrations'],
      cta: 'Contact Us', highlight: false,
    },
  ]
  return (
    <section id="pricing" style={{ padding: '100px max(24px, calc((100% - 1200px) / 2))', background: '#E8F0E8' }}>
      <div style={{ textAlign: 'center', marginBottom: 64 }}>
        <div style={{ display: 'inline-block', background: `${T.primaryGreen}28`, color: T.primaryGreen, fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', padding: '5px 14px', borderRadius: 100, marginBottom: 16 }}>
          Pricing
        </div>
        <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', fontWeight: 800, color: T.darkGreen, letterSpacing: -1, marginBottom: 12 }}>
          Simple, honest pricing
        </h2>
        <p style={{ fontSize: 17, color: '#607060' }}>Start free — no credit card required.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, maxWidth: 960, margin: '0 auto' }}>
        {plans.map((p, i) => (
          <div key={i} style={{
            background: p.highlight ? T.darkGreen : '#fff',
            borderRadius: `${T.cardRadius}px`, padding: '36px 32px',
            boxShadow: p.highlight ? `0 20px 48px ${T.darkGreen}44` : '0 2px 12px rgba(0,0,0,0.05)',
            border: p.highlight ? 'none' : '1px solid rgba(107,143,113,0.12)',
            position: 'relative',
            transform: p.highlight ? 'scale(1.04)' : 'none', transition: 'all 0.25s',
          }}
            onMouseEnter={e => !p.highlight && (e.currentTarget.style.transform = 'translateY(-4px)')}
            onMouseLeave={e => !p.highlight && (e.currentTarget.style.transform = 'none')}>
            {p.highlight && (
              <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: T.accentColor, color: '#fff', fontSize: 11, fontWeight: 700, padding: '4px 14px', borderRadius: 100, letterSpacing: 0.5, whiteSpace: 'nowrap' }}>
                ✦ Most Popular
              </div>
            )}
            <h3 style={{ fontSize: 22, fontWeight: 800, color: p.highlight ? '#fff' : T.darkGreen, marginBottom: 6 }}>{p.name}</h3>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 2, marginBottom: 8 }}>
              <span style={{ fontSize: 36, fontWeight: 900, color: p.highlight ? '#fff' : T.darkGreen, letterSpacing: -1 }}>{p.price}</span>
              <span style={{ fontSize: 15, color: p.highlight ? 'rgba(255,255,255,0.7)' : '#888' }}>{p.period}</span>
            </div>
            <p style={{ fontSize: 14, color: p.highlight ? 'rgba(255,255,255,0.75)' : '#888', marginBottom: 24, lineHeight: 1.5 }}>{p.desc}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
              {p.features.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5, color: p.highlight ? 'rgba(255,255,255,0.9)' : '#404840' }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: p.highlight ? 'rgba(255,255,255,0.2)' : `${T.primaryGreen}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon name="check" size={11} color={p.highlight ? '#fff' : T.primaryGreen} />
                  </div>
                  {f}
                </div>
              ))}
            </div>
            <a href="#contact" style={{
              display: 'block', textAlign: 'center', padding: '13px 0', borderRadius: 10, fontSize: 15, fontWeight: 700,
              background: p.highlight ? '#fff' : T.primaryGreen, color: p.highlight ? T.darkGreen : '#fff',
              textDecoration: 'none', transition: 'all 0.2s',
              boxShadow: p.highlight ? '0 4px 16px rgba(255,255,255,0.2)' : `0 2px 10px ${T.primaryGreen}44`,
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.opacity = '0.9' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.opacity = '1' }}>
              {p.cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

function CTABanner() {
  return (
    <section style={{
      padding: '80px max(24px, calc((100% - 1200px) / 2))',
      background: `linear-gradient(135deg, ${T.darkGreen} 0%, ${T.primaryGreen} 100%)`,
      textAlign: 'center', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: -60, left: '10%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -60, right: '10%', width: 240, height: 240, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
      <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 44px)', fontWeight: 900, color: '#fff', letterSpacing: -1, marginBottom: 16 }}>
        Ready to replace your paper punch card?
      </h2>
      <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', maxWidth: 480, margin: '0 auto 36px' }}>
        Join hundreds of businesses already running their own loyalty programs with Loyaltix.
      </p>
      <a href="#pricing" style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        background: '#fff', color: T.darkGreen, padding: '15px 32px', borderRadius: 12, fontSize: 17, fontWeight: 800,
        textDecoration: 'none', boxShadow: '0 8px 32px rgba(0,0,0,0.2)', transition: 'all 0.2s',
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.25)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.2)' }}>
        Get Started Free <Icon name="arrow" size={18} color={T.darkGreen} />
      </a>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact" style={{ background: '#111315', padding: '48px max(24px, calc((100% - 1200px) / 2)) 32px', color: 'rgba(255,255,255,0.6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 32, marginBottom: 36 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: T.primaryGreen, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontSize: 16, fontWeight: 800 }}>L</span>
            </div>
            <span style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>Loyaltix</span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, maxWidth: 260 }}>
            Digital loyalty programs for small businesses. No app. No friction. Live in minutes.
          </p>
          <div style={{ marginTop: 16, fontSize: 13, color: T.primaryGreen, fontWeight: 600 }}>
            Available in Arabic | متوفر بالعربية
          </div>
        </div>
        <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>Product</div>
            {['How it Works', 'Features', 'Pricing'].map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(/ /g, '-')}`}
                style={{ display: 'block', fontSize: 14, color: 'rgba(255,255,255,0.6)', textDecoration: 'none', marginBottom: 8, transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>{l}</a>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>Legal</div>
            {['Privacy Policy', 'Terms of Service', 'Contact'].map(l => (
              <a key={l} href="#"
                style={{ display: 'block', fontSize: 14, color: 'rgba(255,255,255,0.6)', textDecoration: 'none', marginBottom: 8, transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>{l}</a>
            ))}
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 20, fontSize: 13, color: 'rgba(255,255,255,0.3)', textAlign: 'center' }}>
        © 2026 Loyaltix. All rights reserved.
      </div>
    </footer>
  )
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  return (
    <div>
      <CustomCursor />
      <Navbar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <Hero />
      <SocialProof />
      <HowItWorks />
      <Features />
      <Mockup />
      <Pricing />
      <CTABanner />
      <Footer />
    </div>
  )
}
