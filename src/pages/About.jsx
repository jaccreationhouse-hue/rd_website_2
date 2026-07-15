import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, BookOpen, Target, Eye, Heart, CheckCircle, ChevronRight } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import ScrollReveal from '../components/ScrollReveal';

const NAVY = '#030F26';
const GOLD = '#E3B95C';
const GOLD_D = '#C59B27';
const WHITE = '#FFFFFF';
const MUTED = '#64748B';
const PARCHMENT = '#F5F0E8';

/* ─── Animated counter ─── */
function AnimCounter({ end, suffix = '', prefix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const t0 = performance.now();
        const endV = parseFloat(end);
        const run = (now) => {
          const p = Math.min((now - t0) / duration, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setCount(Math.floor(ease * endV));
          if (p < 1) requestAnimationFrame(run);
          else setCount(endV);
        };
        requestAnimationFrame(run);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

const TIMELINE = [
  { year: '2005', title: 'Foundation', desc: 'RD National College established in Erode with a vision for quality education in Arts & Science.' },
  { year: '2009', title: 'Technology Expansion', desc: 'Launched Computer Science and BCA departments with state-of-the-art computer labs.' },
  { year: '2014', title: 'NAAC Accreditation', desc: 'Received NAAC accreditation, cementing our position as a quality-first institution.' },
  { year: '2018', title: 'Apple Partnership', desc: 'Partnered with Apple Developer Academy, becoming one of few colleges in Tamil Nadu with Apple integration.' },
  { year: '2021', title: 'Stark Industries Lab', desc: 'Inaugurated the Stark Industries Innovation Lab with high-performance computing and AI infrastructure.' },
  { year: '2024', title: 'AI & Cyber Security', desc: 'Launched B.Sc Artificial Intelligence & Data Science and B.Sc Cyber Security programs.' },
];

const LEADERSHIP = [
  { name: 'Mr. Raghul S.', title: 'Chairman', quote: 'Innovation thrives where curiosity meets opportunity.', img: '/images/team/chairman.jpg' },
  { name: 'Dr. Priya Moorthy', title: 'Principal', quote: 'Our mission is to shape thinkers who transform the world.', img: '/images/team/principal.jpg' },
  { name: 'Dr. Senthil Kumar', title: 'Dean — Science & IT', quote: 'Technology is the bridge between ambition and achievement.', img: '/images/team/acadamicdirector.jpg' },
  { name: 'Prof. Radha Krishnan', title: 'Placement Director', quote: "Every student's career is our most important project.", img: '/images/team/radha.jpg' },
];

const ACCREDITATIONS = [
  { label: 'NAAC', subLabel: 'Grade B+ Accredited', color: '#E3B95C' },
  { label: 'UGC', subLabel: '2(f) & 12(B) Recognized', color: '#2563EB' },
  { label: 'AICTE', subLabel: 'All Programs Approved', color: '#10B981' },
  { label: 'Periyar', subLabel: 'University Affiliated', color: '#EF4444' },
];

const TABS = [
  {
    id: 'vision',
    label: 'Vision',
    icon: Eye,
    content: 'To be a world-class institution that produces future-ready graduates — ethically grounded, intellectually capable, and globally competitive — by blending academic rigour with real-world industry exposure.',
  },
  {
    id: 'mission',
    label: 'Mission',
    icon: Target,
    content: 'To provide quality education that integrates modern technology, industry-certified curricula, and mentored research opportunities. We equip every student with skills, values, and confidence to excel in their professional journey.',
  },
  {
    id: 'values',
    label: 'Values',
    icon: Heart,
    content: 'Excellence, Integrity, Innovation, and Inclusivity form the foundation of everything we do. We believe in nurturing the whole person — academic ability, character, and a compassion for community.',
  },
];

const STATS = [
  { val: '18', suffix: '+', label: 'Years of Excellence' },
  { val: '2500', suffix: '+', label: 'Alumni Placed' },
  { val: '21', suffix: '+', label: 'Programs Offered' },
  { val: '94', suffix: '%', label: 'Placement Rate' },
];

export default function About() {
  const [activeTab, setActiveTab] = useState('vision');
  const timelineRef = useRef(null);

  const scrollTimeline = (dir) => {
    if (timelineRef.current) {
      timelineRef.current.scrollBy({ left: dir * 280, behavior: 'smooth' });
    }
  };

  return (
    <>
      <SEOMeta
        title="About Us — RD National College of Arts and Science, Erode"
        description="Learn about RD National College's history, leadership, accreditations, and commitment to academic excellence since 2005. NAAC Accredited, Periyar University Affiliated."
      />

      {/* ── HERO ── */}
      <section style={{
        background: `linear-gradient(145deg, ${NAVY} 0%, #0B1E43 55%, ${NAVY} 100%)`,
        paddingTop: 148,
        paddingBottom: 100,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '10%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,185,92,0.08) 0%, transparent 65%)' }} className="ambient-glow" />
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#E3B95C 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            <div>
              <ScrollReveal>
                <span className="section-eyebrow">About Our Institution</span>
                <h1 style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 800,
                  fontSize: 'clamp(34px, 4vw, 58px)',
                  color: WHITE,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                  marginBottom: 24,
                }}>
                  Building Leaders<br />
                  <span style={{ color: GOLD }}>Since 2005</span>
                </h1>
                <p style={{ fontSize: 16, color: '#94A3B8', lineHeight: 1.8, maxWidth: 500, marginBottom: 36 }}>
                  RD National College of Arts and Science is a premier institution in Erode, Tamil Nadu, committed to delivering quality education that blends academic excellence with industry relevance.
                </p>
                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                  <Link to="/admissions" className="btn-premium-primary">Apply Now <ArrowRight size={15} /></Link>
                  <Link to="/courses" className="btn-premium-secondary">Our Programs</Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Image + stats overlay */}
            <ScrollReveal delay={0.1}>
              <div style={{ position: 'relative' }}>
                <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.4)' }}>
                  <img src="/images/life at rd/frontviewiland.jpg" alt="RD National Campus" style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(3,15,38,0.6) 0%, transparent 50%)' }} />
                </div>
                {/* Overlapping stats row */}
                <div style={{
                  position: 'absolute', bottom: -24, left: '50%', transform: 'translateX(-50%)',
                  display: 'flex', gap: 1,
                  background: '#FFFFFF',
                  borderRadius: 14,
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(3,15,38,0.15)',
                  minWidth: 380,
                }}>
                  {STATS.map((s, i) => (
                    <div key={s.label} style={{
                      flex: 1, padding: '16px 12px', textAlign: 'center',
                      borderRight: i < STATS.length - 1 ? '1px solid #F1F5F9' : 'none',
                    }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 22, color: NAVY, lineHeight: 1 }}>
                        <AnimCounter end={s.val} suffix={s.suffix} />
                      </div>
                      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10.5, color: MUTED, marginTop: 4 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── HORIZONTAL TIMELINE ── */}
      <section style={{ background: WHITE, padding: '120px 0 100px', borderBottom: '1px solid #E2E8F0', paddingTop: 80 }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 52 }}>
              <div>
                <span className="section-eyebrow-dark">Our History</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(24px, 2.5vw, 38px)', color: NAVY, letterSpacing: '-0.02em' }}>
                  Milestones of Excellence
                </h2>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {[ChevronRight, ChevronRight].map((Icon, i) => (
                  <button
                    key={i}
                    onClick={() => scrollTimeline(i === 0 ? -1 : 1)}
                    style={{
                      width: 40, height: 40, borderRadius: 10,
                      border: '2px solid #E2E8F0',
                      background: WHITE, cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: MUTED, transform: i === 0 ? 'rotate(180deg)' : 'none',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.color = GOLD_D; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.color = MUTED; }}
                  >
                    <Icon size={16} />
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Scrollable horizontal timeline */}
          <div ref={timelineRef} style={{ overflowX: 'auto', paddingBottom: 24 }} className="no-scrollbar">
            <div style={{ display: 'flex', gap: 0, minWidth: 'max-content', position: 'relative', paddingTop: 40 }}>
              {/* Timeline line */}
              <div style={{ position: 'absolute', top: 20, left: 24, right: 24, height: 2, background: 'linear-gradient(90deg, #E3B95C, rgba(227,185,92,0.2))' }} />

              {TIMELINE.map((item, i) => (
                <div key={item.year} style={{ width: 240, padding: '0 28px 0 0', position: 'relative' }}>
                  {/* Dot */}
                  <div style={{
                    position: 'absolute', top: 11.5,
                    width: 16, height: 16, borderRadius: '50%',
                    background: NAVY, border: `3px solid ${GOLD}`,
                    boxShadow: `0 0 12px rgba(227,185,92,0.5)`,
                    zIndex: 1,
                  }} />
                  {/* Card */}
                  <div style={{ marginTop: 52, background: PARCHMENT, borderRadius: 12, padding: '20px', border: '1px solid #E8E0D0' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: GOLD_D, letterSpacing: '0.08em', marginBottom: 8 }}>
                      {item.year}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15, color: NAVY, marginBottom: 8 }}>
                      {item.title}
                    </h3>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: MUTED, lineHeight: 1.5 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS COUNTER (Dark) ── */}
      <section style={{ background: NAVY, padding: '100px 0', borderBottom: '1px solid rgba(227,185,92,0.1)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#E3B95C 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, background: 'rgba(255,255,255,0.04)', borderRadius: 20, overflow: 'hidden' }}>
            {STATS.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.07}>
                <div style={{ padding: '52px 24px', textAlign: 'center', borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 52, color: WHITE, lineHeight: 1, marginBottom: 10 }}>
                    <AnimCounter end={s.val} suffix={s.suffix} />
                  </div>
                  <div style={{ width: 36, height: 3, background: `linear-gradient(90deg, ${GOLD}, ${GOLD_D})`, margin: '0 auto 16px', borderRadius: 2 }} />
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: '#64748B', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{s.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISION / MISSION / VALUES TABS ── */}
      <section style={{ background: PARCHMENT, padding: '120px 0', borderBottom: '1px solid #E8E0D0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-eyebrow-dark">Our Philosophy</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(26px, 2.8vw, 42px)', color: NAVY, letterSpacing: '-0.02em' }}>
                What Drives Us
              </h2>
            </div>
          </ScrollReveal>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 60, alignItems: 'start' }}>
            {/* Tab buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {TABS.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 14,
                      padding: '18px 22px',
                      borderRadius: 12,
                      background: isActive ? NAVY : WHITE,
                      border: `2px solid ${isActive ? NAVY : '#E2E8F0'}`,
                      color: isActive ? WHITE : MUTED,
                      cursor: 'pointer',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 700,
                      fontSize: 16,
                      textAlign: 'left',
                      transition: 'all 0.3s ease',
                      boxShadow: isActive ? '0 12px 28px rgba(3,15,38,0.18)' : 'none',
                    }}
                  >
                    <Icon size={20} style={{ color: isActive ? GOLD : MUTED, flexShrink: 0 }} />
                    {tab.label}
                    {isActive && <ChevronRight size={16} style={{ marginLeft: 'auto', color: GOLD }} />}
                  </button>
                );
              })}
            </div>

            {/* Tab content */}
            <div>
              {TABS.map(tab => {
                if (tab.id !== activeTab) return null;
                const Icon = tab.icon;
                return (
                  <div key={tab.id} style={{ animation: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
                      <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(227,185,92,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={24} style={{ color: GOLD_D }} />
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 32, color: NAVY, letterSpacing: '-0.01em' }}>{tab.label}</h3>
                    </div>
                    <p style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: 17,
                      color: '#334155',
                      lineHeight: 1.85,
                      borderLeft: `4px solid ${GOLD}`,
                      paddingLeft: 24,
                    }}>
                      {tab.content}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP GRID ── */}
      <section style={{ background: WHITE, padding: '120px 0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-eyebrow-dark">Leadership</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(26px, 2.8vw, 42px)', color: NAVY, letterSpacing: '-0.02em' }}>
                Guided by Experience
              </h2>
            </div>
          </ScrollReveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {LEADERSHIP.map((person, i) => (
              <ScrollReveal key={person.name} delay={i * 0.06}>
                <div className="leadership-card" style={{ border: '1px solid #E2E8F0' }}>
                  <div style={{ height: 240, overflow: 'hidden', background: '#F1F5F9' }}>
                    <img src={person.img} alt={person.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  <div style={{ padding: '22px' }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 16.5, color: NAVY, marginBottom: 4 }}>{person.name}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, color: GOLD_D, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 14 }}>{person.title}</div>
                    <div style={{ width: 32, height: 2, background: `linear-gradient(90deg, ${GOLD}, ${GOLD_D})`, marginBottom: 14, borderRadius: 1 }} />
                    <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 13.5, color: MUTED, lineHeight: 1.6 }}>"{person.quote}"</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACCREDITATIONS ── */}
      <section style={{ background: NAVY, padding: '100px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#E3B95C 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <span className="section-eyebrow">Recognition</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(24px, 2.5vw, 38px)', color: WHITE, letterSpacing: '-0.02em' }}>
                Quality Assured
              </h2>
            </div>
          </ScrollReveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            {ACCREDITATIONS.map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.07}>
                <div className="dark-glass-card gold-glow-hover" style={{
                  borderRadius: 16,
                  padding: '36px 28px',
                  textAlign: 'center',
                  border: `1px solid ${item.color}25`,
                }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 14,
                    background: `${item.color}15`,
                    border: `2px solid ${item.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}>
                    <Award size={24} style={{ color: item.color }} />
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 22, color: WHITE, marginBottom: 8 }}>{item.label}</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: '#64748B' }}>{item.subLabel}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: 64 }}>
            <Link to="/admissions" className="btn-premium-primary" style={{ fontSize: 15, padding: '14px 36px' }}>
              Apply to RD National — 2026–27 <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
