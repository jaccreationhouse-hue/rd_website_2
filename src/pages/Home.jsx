import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Award, Users, BookOpen, Briefcase,
  Code, Cpu, Camera, BarChart3, GraduationCap, Clock, ShieldCheck, CheckCircle2, ChevronLeft, ChevronRight
} from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import ScrollReveal from '../components/ScrollReveal';

/* ─── Styling Constants ─── */
const BLUE_DARK = '#0A2540';
const BLUE_BRAND = '#1E3A8A';
const GOLD = '#D97706';
const GOLD_LIGHT = '#FBBF24';
const GRAY_BG = '#F8FAFC';
const WHITE = '#FFFFFF';
const TEXT_MUTED = '#64748B';
const TEXT_DARK = '#1E293B';

const RECRUITERS = ['Microsoft', 'Infosys', 'TCS', 'Zoho', 'Accenture', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'IBM', 'Capgemini', 'Deloitte'];

const STATS = [
  { val: '2500', suffix: '+', label: 'Alumni Network' },
  { val: '94', suffix: '%', label: 'Placement Rate' },
  { val: '21', suffix: '+', label: 'Programs Offered' },
  { val: '18', suffix: '+', label: 'Years of Legacy' },
];

const DEPARTMENTS = [
  {
    icon: Code,
    name: 'Computer Applications',
    short: 'BCA',
    desc: 'Advanced software development, mobile application designs, and database administrations.',
    slug: 'bca',
    coursesCount: '1 Course'
  },
  {
    icon: Cpu,
    name: 'Computer Science & AI',
    short: 'B.Sc',
    desc: 'Artificial intelligence modeling, data sciences, cybersecurity, and computer networks.',
    slug: 'bsc-cs',
    coursesCount: '3 Courses'
  },
  {
    icon: Camera,
    name: 'Visual Communication',
    short: 'B.Sc',
    desc: 'Photography shoot floors, television production, graphic layouts, and animation pipelines.',
    slug: 'bsc-viscom',
    coursesCount: '1 Course'
  },
  {
    icon: BarChart3,
    name: 'Commerce & Management',
    short: 'B.Com & BBA',
    desc: 'Corporate accounting, cost analysis, financial management, and business administration.',
    slug: 'bba',
    coursesCount: '4 Courses'
  },
  {
    icon: GraduationCap,
    name: 'Costume Design & Fashion',
    short: 'B.Sc',
    desc: 'Apparel fabrication, fabric selection, fashion sketching, and digital CAD patterning.',
    slug: 'bsc-cdf',
    coursesCount: '1 Course'
  }
];

const LABS = [
  { title: 'Stark Collaboration Lab', category: 'Computing', desc: 'Linux server arrays and Kubernetes deployment systems.', img: '/images/life at rd/stark.jpg' },
  { title: 'iLand Learning Sandbox', category: 'Creative', desc: 'Collaborative presentation workspace and media suites.', img: '/images/life at rd/frontviewiland.jpg' },
  { title: 'Professional Shoot Floor', category: 'Media', desc: 'Acoustic sound booth, cinema capture rigs, and VFX editing screens.', img: '/images/life at rd/shootfloor.jpg' },
  { title: 'Fashion Curation Studio', category: 'Design', desc: 'Apparel patterns, sewing platforms, and design display racks.', img: '/images/life at rd/cdf.jpg' },
];

const UPDATES = [
  { category: 'Innovation', date: 'July 12, 2026', title: 'RD National Hackathon 2026 finishes with 120+ code submissions.', img: '/images/life at rd/microsoft.jpg' },
  { category: 'Admissions', date: 'July 10, 2026', title: 'Apple Developer certification admissions open for new batches.', img: '/images/life at rd/lib4.jpg' },
  { category: 'Exhibition', date: 'July 5, 2026', title: 'Annual Fashion Design runway showcases sustainable apparel models.', img: '/images/life at rd/cdf.jpg' }
];

/* ─── Animated Stat Counter ─── */
function StatCounter({ end, suffix = '', prefix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const startTime = performance.now();
        const endVal = parseFloat(end);
        const step = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(ease * endVal));
          if (progress < 1) requestAnimationFrame(step);
          else setCount(endVal);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

export default function Home() {
  return (
    <>
      <SEOMeta
        title="RD National College of Arts and Science, Erode — Admissions Open 2026–27"
        description="Tamil Nadu's premier institution offering BCA, B.Sc AI & Data Science, Visual Communication, Commerce & more. NAAC Accredited. 94% placement rate. Admissions Open 2026–27."
      />

      {/* ══════════════════════════════════════════════════════
          1. HERO SECTION — EDUKER STYLE CAROUSEL BANNER
      ══════════════════════════════════════════════════════ */}
      <section style={{
        minHeight: '85vh',
        background: BLUE_DARK,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 108,
      }}>
        {/* Grand campus background photo */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: "url('/images/life at rd/frontviewiland.jpg')",
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.45, zIndex: 1, pointerEvents: 'none'
        }} />
        
        {/* Soft linear dark gradient overlay for text readability */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.2) 100%)',
          zIndex: 2, pointerEvents: 'none'
        }} />

        {/* Minimalist carousel navigation controls (left/right margins) */}
        <button style={{
          position: 'absolute', left: 24, zIndex: 5,
          width: 50, height: 50, borderRadius: '50%',
          border: '1.5px solid rgba(255,255,255,0.25)',
          background: 'rgba(0,0,0,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: WHITE, cursor: 'pointer', transition: 'all 0.25s'
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.borderColor = WHITE; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.3)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; }}
          aria-label="Previous Slide"
        >
          <ChevronLeft size={22} />
        </button>

        <button style={{
          position: 'absolute', right: 24, zIndex: 5,
          width: 50, height: 50, borderRadius: '50%',
          border: '1.5px solid rgba(255,255,255,0.25)',
          background: 'rgba(0,0,0,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: WHITE, cursor: 'pointer', transition: 'all 0.25s'
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.borderColor = WHITE; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.3)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; }}
          aria-label="Next Slide"
        >
          <ChevronRight size={22} />
        </button>

        {/* Hero text overlay (aligned directly on background) */}
        <div className="container" style={{ position: 'relative', zIndex: 3, paddingTop: 40, paddingBottom: 120 }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <ScrollReveal>
                
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: GOLD_LIGHT,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: 16
                }}>
                  RD NATIONAL COLLEGE
                </span>

                <h1 style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 800,
                  fontSize: 'clamp(38px, 4.8vw, 64px)',
                  lineHeight: 1.1,
                  color: WHITE,
                  letterSpacing: '-0.02em',
                  marginBottom: 20,
                  textShadow: '0 2px 10px rgba(0,0,0,0.3)'
                }}>
                  Together We'll<br />
                  Explore New Things
                </h1>

                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 17.5,
                  color: '#CBD5E1',
                  lineHeight: 1.7,
                  marginBottom: 36,
                  maxWidth: 620,
                  textShadow: '0 1px 4px rgba(0,0,0,0.2)'
                }}>
                  We believe everyone should have the opportunity to create progress through technology, creative media, and business leadership.
                </p>

                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                  <Link to="/courses" style={{
                    padding: '14px 36px',
                    fontSize: 14.5,
                    fontWeight: 700,
                    fontFamily: 'var(--font-heading)',
                    color: WHITE,
                    background: '#2B62FF',
                    border: 'none',
                    borderRadius: 4,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.25s',
                    boxShadow: '0 4px 14px rgba(43,98,255,0.4)'
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#1E4EDB'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#2B62FF'; e.currentTarget.style.transform = 'translateY(0)'; }}
                  >
                    Find Courses
                  </Link>
                </div>

              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          2. OVERLAPPING THREE-COLUMN FEATURE CARD (EDUKER STYLE)
      ══════════════════════════════════════════════════════ */}
      <section style={{ position: 'relative', marginTop: -60, zIndex: 10 }}>
        <div className="container">
          <div style={{
            background: WHITE,
            borderRadius: 8,
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.08)',
            border: '1px solid #E2E8F0',
            padding: '40px 32px',
          }}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              
              {/* Box 1: Graduation */}
              <div style={{ display: 'flex', gap: 20 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: '50%',
                  background: 'rgba(43,98,255,0.06)',
                  border: '1.5px solid rgba(43,98,255,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <GraduationCap size={24} style={{ color: '#2B62FF' }} />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 16.5, color: BLUE_DARK, marginBottom: 8 }}>
                    Graduation
                  </h4>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: TEXT_MUTED, lineHeight: 1.5, marginBottom: 14 }}>
                    RD National College is recognized by UGC under sections 2(f) &amp; 12(B) to deliver elite degrees.
                  </p>
                  <Link to="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 700, color: TEXT_DARK, textDecoration: 'none', transition: 'color 0.2s' }}
                    className="learn-more-link"
                  >
                    Learn More <ArrowRight size={14} style={{ color: GOLD }} />
                  </Link>
                </div>
              </div>

              {/* Box 2: University Life */}
              <div style={{ display: 'flex', gap: 20, borderLeft: '1px solid #E2E8F0', borderRight: '1px solid #E2E8F0', paddingLeft: 24, paddingRight: 24 }} className="middle-feature-box">
                <div style={{
                  width: 52, height: 52, borderRadius: '50%',
                  background: 'rgba(43,98,255,0.06)',
                  border: '1.5px solid rgba(43,98,255,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Users size={22} style={{ color: '#2B62FF' }} />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 16.5, color: BLUE_DARK, marginBottom: 8 }}>
                    University Life
                  </h4>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: TEXT_MUTED, lineHeight: 1.5, marginBottom: 14 }}>
                    Step inside specialized Stark software sandboxes, cinema production capture rigs, and CDF apparel suites.
                  </p>
                  <Link to="/campus-life" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 700, color: TEXT_DARK, textDecoration: 'none', transition: 'color 0.2s' }}
                    className="learn-more-link"
                  >
                    Learn More <ArrowRight size={14} style={{ color: GOLD }} />
                  </Link>
                </div>
              </div>

              {/* Box 3: Education Services */}
              <div style={{ display: 'flex', gap: 20 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: '50%',
                  background: 'rgba(43,98,255,0.06)',
                  border: '1.5px solid rgba(43,98,255,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <BookOpen size={22} style={{ color: '#2B62FF' }} />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 16.5, color: BLUE_DARK, marginBottom: 8 }}>
                    Education Services
                  </h4>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: TEXT_MUTED, lineHeight: 1.5, marginBottom: 14 }}>
                    Dedicated placement cells, software developer tracks, and competitive aptitude programs are run yearly.
                  </p>
                  <Link to="/admissions" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 700, color: TEXT_DARK, textDecoration: 'none', transition: 'color 0.2s' }}
                    className="learn-more-link"
                  >
                    Learn More <ArrowRight size={14} style={{ color: GOLD }} />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          3. ABOUT THE COLLEGE & INSTITUTIONAL STATS
      ══════════════════════════════════════════════════════ */}
      <section style={{ background: WHITE, padding: '100px 0 60px' }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: welcome content */}
            <div className="lg:col-span-7">
              <ScrollReveal>
                <span className="section-eyebrow-dark" style={{ color: GOLD }}>Welcome to RD National</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(28px, 2.5vw, 42px)', color: BLUE_DARK, letterSpacing: '-0.02em', marginTop: 6, marginBottom: 20 }}>
                  Shaping Ambition and Character in Erode
                </h2>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15.5, color: TEXT_DARK, lineHeight: 1.7, marginBottom: 16 }}>
                  RD National College of Arts and Science is a premier co-educational institution located in Erode, Tamil Nadu. Established with the vision to provide high-quality tertiary education to students, the college maintains a standard academic environment coupled with contemporary practical systems.
                </p>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: TEXT_MUTED, lineHeight: 1.7, marginBottom: 24 }}>
                  Through NAAC accreditations, affiliations with Periyar University, and approval under UGC sections 2(f) &amp; 12(B), we maintain the highest academic standards. Our students are empowered with systematic career preparation, coding tracks, creative design labs, and financial workshops.
                </p>
                
                {/* 4 Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginTop: 32 }}>
                  {STATS.map(s => (
                    <div key={s.label} style={{ borderLeft: `3px solid ${GOLD}`, paddingLeft: 14 }}>
                      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 26, color: BLUE_BRAND, lineHeight: 1 }}>
                        <StatCounter end={s.val} suffix={s.suffix} />
                      </div>
                      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: TEXT_MUTED, marginTop: 4 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right side: standard photo container */}
            <div className="lg:col-span-5">
              <ScrollReveal delay={0.08}>
                <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid #E2E8F0', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                  <img
                    src="/images/life at rd/ilandopen.jpg"
                    alt="RD College Campus grounds"
                    style={{ width: '100%', height: 320, objectFit: 'cover', display: 'block' }}
                  />
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          4. LEADERSHIP SECTION (Chairman & Principal Desk)
      ══════════════════════════════════════════════════════ */}
      <section style={{ background: GRAY_BG, padding: '90px 0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 54 }}>
              <span className="section-eyebrow-dark" style={{ color: GOLD }}>Leadership Message</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(26px, 2.5vw, 38px)', color: BLUE_DARK, letterSpacing: '-0.02em', marginTop: 4 }}>
                From the Desk of Leaders
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Card 1: Chairman */}
            <ScrollReveal>
              <div style={{
                background: WHITE,
                borderRadius: 16,
                border: '1px solid #E2E8F0',
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                  <img
                    src="/images/team/chairman.jpg"
                    alt="Mr. Raghul S., Chairman"
                    style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${GOLD}` }}
                  />
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 16, color: BLUE_DARK }}>Mr. Raghul S.</h4>
                    <span style={{ fontSize: 12.5, color: TEXT_MUTED }}>Chairman</span>
                  </div>
                </div>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, color: TEXT_DARK, lineHeight: 1.7, fontStyle: 'italic', flex: 1 }}>
                  "We founded RD National College with the mandate to offer career-first education that transforms young minds into capable professionals. We align directly with industrial requirements so that our students remain day-1 ready for global job roles."
                </p>
              </div>
            </ScrollReveal>

            {/* Card 2: Principal */}
            <ScrollReveal delay={0.08}>
              <div style={{
                background: WHITE,
                borderRadius: 16,
                border: '1px solid #E2E8F0',
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                  <img
                    src="/images/team/principal.jpg"
                    alt="Dr. Principal"
                    style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${GOLD}` }}
                  />
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 16, color: BLUE_DARK }}>Dr. Principal</h4>
                    <span style={{ fontSize: 12.5, color: TEXT_MUTED }}>Principal</span>
                  </div>
                </div>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, color: TEXT_DARK, lineHeight: 1.7, fontStyle: 'italic', flex: 1 }}>
                  "Academic discipline combined with state-of-the-art facilities like our Stark Lab is the foundation of our institution. We foster holistic growth, ensuring students excel in university ranks and placement records alike."
                </p>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          5. ACADEMIC PROGRAMS
      ══════════════════════════════════════════════════════ */}
      <section style={{ background: WHITE, padding: '90px 0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 54 }}>
              <span className="section-eyebrow-dark" style={{ color: GOLD }}>Courses Directory</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(26px, 2.5vw, 38px)', color: BLUE_DARK, letterSpacing: '-0.02em', marginTop: 4 }}>
                Academic Programs Offered
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept, idx) => {
              const Icon = dept.icon;
              return (
                <ScrollReveal key={dept.slug} delay={idx * 0.05}>
                  <Link to={`/courses/${dept.slug}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                    <div className="hover-card-lift" style={{
                      borderRadius: 12,
                      border: '1px solid #E2E8F0',
                      background: WHITE,
                      padding: '28px',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      cursor: 'pointer',
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                        <div style={{
                          width: 44, height: 44, borderRadius: 10,
                          background: 'rgba(30,58,138,0.06)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Icon size={20} style={{ color: BLUE_BRAND }} />
                        </div>
                        <span style={{
                          fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700,
                          color: GOLD, background: 'rgba(217,119,6,0.08)',
                          padding: '3px 8px', borderRadius: 4, textTransform: 'uppercase'
                        }}>
                          {dept.coursesCount}
                        </span>
                      </div>
                      <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15.5, color: BLUE_DARK, marginBottom: 8 }}>
                        {dept.name}
                      </h4>
                      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: TEXT_MUTED, lineHeight: 1.5, flex: 1 }}>
                        {dept.desc}
                      </p>
                      <div style={{ borderTop: '1px solid #F1F5F9', marginTop: 20, paddingTop: 12, display: 'flex', alignItems: 'center', gap: 4, fontSize: 12.5, fontWeight: 700, color: BLUE_BRAND }}>
                        Explore Department <ArrowRight size={13} />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          6. PLACEMENTS & HIRING PARTNERS
      ══════════════════════════════════════════════════════ */}
      <section style={{ background: GRAY_BG, padding: '90px 0' }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Placement Info */}
            <div className="lg:col-span-5">
              <ScrollReveal>
                <span className="section-eyebrow-dark" style={{ color: GOLD }}>Training &amp; Careers</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(26px, 2.5vw, 38px)', color: BLUE_DARK, letterSpacing: '-0.02em', marginTop: 4, marginBottom: 18 }}>
                  94% Placements Track Record
                </h2>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, color: TEXT_MUTED, lineHeight: 1.6, marginBottom: 28 }}>
                  Our students are placed at leading software corporations, banking sectors, and television broadcast houses. We offer custom aptitude coaching, personality enhancements, and mock interview preparations.
                </p>
              </ScrollReveal>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {[
                  { label: 'Highest Package', val: '6.5', suffix: ' LPA', prefix: '₹' },
                  { label: 'Overall Placed Rate', val: '94', suffix: '%' },
                ].map(s => (
                  <div key={s.label} style={{ background: WHITE, border: '1px solid #E2E8F0', padding: '16px 20px', borderRadius: 10 }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 24, color: GOLD }}>
                      <StatCounter end={s.val} suffix={s.suffix} prefix={s.prefix} />
                    </div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: TEXT_MUTED, marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Placements image */}
            <div className="lg:col-span-7">
              <ScrollReveal delay={0.08}>
                <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid #E2E8F0', height: 320 }}>
                  <img
                    src="/images/life at rd/lib4.jpg"
                    alt="Students reading and preparing for placements"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </ScrollReveal>
            </div>

          </div>

          {/* Hiring Partners ticker */}
          <div style={{ borderTop: '1px solid #E2E8F0', marginTop: 54, paddingTop: 36 }}>
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, color: TEXT_MUTED, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Hiring Partners
              </span>
            </div>

            <div className="marquee-container" style={{ background: WHITE, border: '1px solid #E2E8F0', borderRadius: 10, padding: '12px 0' }}>
              <div className="marquee-content-slow">
                {[...RECRUITERS, ...RECRUITERS].map((name, i) => (
                  <div
                    key={name + i}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      fontFamily: 'var(--font-heading)',
                      fontSize: 14,
                      fontWeight: 700,
                      color: BLUE_DARK,
                      padding: '0 24px',
                      opacity: 0.7,
                    }}
                  >
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: GOLD, marginRight: 12 }} />
                    {name}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          7. CAMPUS INFRASTRUCTURE
      ══════════════════════════════════════════════════════ */}
      <section style={{ background: WHITE, padding: '90px 0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 54 }}>
              <span className="section-eyebrow-dark" style={{ color: GOLD }}>Infrastructure</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(26px, 2.5vw, 38px)', color: BLUE_DARK, letterSpacing: '-0.02em', marginTop: 4 }}>
                Elite Campus Facilities
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LABS.map((lab, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.05}>
                <div style={{
                  borderRadius: 12, overflow: 'hidden', border: '1px solid #E2E8F0',
                  background: WHITE, display: 'flex', flexDirection: 'column', height: '100%'
                }}>
                  <div style={{ height: 180, overflow: 'hidden' }}>
                    <img src={lab.img} alt={lab.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 700, color: GOLD, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 }}>
                      {lab.category}
                    </span>
                    <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14.5, color: BLUE_DARK, marginBottom: 8, lineHeight: 1.3 }}>
                      {lab.title}
                    </h4>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, color: TEXT_MUTED, lineHeight: 1.5, marginBottom: 0 }}>
                      {lab.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          8. NEWS & EVENTS bulletin
      ══════════════════════════════════════════════════════ */}
      <section style={{ background: GRAY_BG, padding: '90px 0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 44 }}>
              <div>
                <span className="section-eyebrow-dark" style={{ color: GOLD }}>Bulletin Board</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(24px, 2.5vw, 36px)', color: BLUE_DARK, letterSpacing: '-0.02em', marginTop: 4 }}>
                  Campus Announcements
                </h2>
              </div>
              <Link to="/events" style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 13.5,
                color: BLUE_BRAND, textDecoration: 'none'
              }}>
                View all updates <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {UPDATES.map((article, idx) => (
              <ScrollReveal key={article.title} delay={idx * 0.05}>
                <Link to="/events" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                  <div className="hover-card-lift" style={{
                    borderRadius: 12, overflow: 'hidden', border: '1px solid #E2E8F0',
                    background: WHITE, height: '100%', display: 'flex', flexDirection: 'column'
                  }}>
                    <div style={{ height: 180, overflow: 'hidden' }}>
                      <img src={article.img} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div style={{ display: 'flex', gap: 8, marginBottom: 10, alignItems: 'center' }}>
                        <span style={{
                          fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 700,
                          color: GOLD, background: 'rgba(217,119,6,0.08)',
                          padding: '2px 8px', borderRadius: 4, textTransform: 'uppercase'
                        }}>{article.category}</span>
                        <span style={{ fontSize: 11.5, color: TEXT_MUTED, display: 'flex', alignItems: 'center', gap: 3 }}>
                          <Clock size={11} /> {article.date}
                        </span>
                      </div>
                      <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14.5, color: BLUE_DARK, lineHeight: 1.35, marginBottom: 12, flex: 1 }}>
                        {article.title}
                      </h4>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 12, color: BLUE_BRAND }}>
                        Read Details <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          9. CALL TO ACTION (HELPLINES)
      ══════════════════════════════════════════════════════ */}
      <section style={{ background: BLUE_DARK, padding: '100px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(217,119,6,0.04) 0%, transparent 70%)' }} />
        
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <ScrollReveal>
            <span className="section-eyebrow" style={{ color: GOLD_LIGHT }}>Admission Desk</span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 800,
              fontSize: 'clamp(28px, 3.2vw, 44px)',
              color: WHITE,
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
              marginBottom: 20,
              maxWidth: 700,
              margin: '16px auto',
            }}>
              Join the Next Batch. Formulate Your Career Path.
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: '#94A3B8', lineHeight: 1.6, maxWidth: 500, margin: '16px auto 36px' }}>
              Our admission officers are ready to assist you through WhatsApp support or physical campus consultation. Admissions open for all programs.
            </p>
            
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/admissions" className="btn-premium-primary" style={{ fontSize: 14, padding: '12px 28px', borderRadius: 8 }}>
                Online Application Portal
              </Link>
              <a
                href="https://wa.me/917373747474"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium-white"
                style={{ fontSize: 14, padding: '11px 24px', borderRadius: 8 }}
              >
                💬 WhatsApp Counselling Support
              </a>
              <Link to="/contact" className="btn-premium-secondary" style={{ fontSize: 14, padding: '11px 24px', borderRadius: 8 }}>
                Connect With Us
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
