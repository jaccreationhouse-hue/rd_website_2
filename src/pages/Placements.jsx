import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, Briefcase, Award, CheckCircle, Quote, Building } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import ScrollReveal from '../components/ScrollReveal';
import { useState, useEffect } from 'react';

const NAVY = '#030F26';
const GOLD = '#E3B95C';
const GOLD_D = '#C59B27';
const WHITE = '#FFFFFF';
const MUTED = '#64748B';
const PARCHMENT = '#F5F0E8';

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
          setCount(endV % 1 !== 0 ? parseFloat((ease * endV).toFixed(1)) : Math.floor(ease * endV));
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

const STATS = [
  { val: '94', suffix: '%', label: 'Overall Placement Rate', icon: TrendingUp, color: '#10B981' },
  { val: '6.5', suffix: ' LPA', prefix: '₹', label: 'Highest Package Offered', icon: Award, color: '#E3B95C' },
  { val: '2500', suffix: '+', label: 'Students Placed Till Date', icon: Users, color: '#2563EB' },
  { val: '80', suffix: '+', label: 'Recruiting Companies', icon: Building, color: '#8B5CF6' },
];

const RECRUITERS = [
  'Microsoft', 'Infosys', 'TCS', 'Zoho', 'Accenture', 'Wipro',
  'HCL', 'Tech Mahindra', 'Cognizant', 'IBM', 'Capgemini', 'Deloitte',
  'Hexaware', 'Mphasis', 'L&T InfoTech', 'NTT Data',
];

const ROADMAP = [
  { step: '01', title: 'Foundation Training', duration: 'Semester 1–2', desc: 'Aptitude, logical reasoning, English communication, and soft skills. Industrial training fundamentals.' },
  { step: '02', title: 'Technical Workshops', duration: 'Semester 3–4', desc: 'Domain-specific technical skills, programming labs, software tools, and industry-level project work.' },
  { step: '03', title: 'Mock Interviews', duration: 'Semester 5', desc: 'Panel mock interviews, group discussion sessions, HR interview coaching, and feedback rounds.' },
  { step: '04', title: 'Campus Drive', duration: 'Semester 6', desc: 'Company presentations, written tests, technical interviews, and offer letter collections during campus drives.' },
];

const TESTIMONIALS = [
  {
    quote: "The Zoho recruitment process was demanding but RD National's coaching sessions prepared me completely. I joined as a Software Developer within weeks of finishing my BCA.",
    author: 'Pranesh K.',
    batch: 'BCA, Batch 2025',
    company: 'Zoho Corporation',
    role: 'Software Developer',
    avatar: '/images/team/radha.jpg',
  },
  {
    quote: "Mock interview sessions at RD National were incredibly realistic. By the time I faced real HR panels, I felt confident and well-prepared. I secured a role at Tech Mahindra.",
    author: 'Karthik S.',
    batch: 'B.Sc CS, Batch 2024',
    company: 'Tech Mahindra',
    role: 'Associate Engineer',
    avatar: '/images/team/admin.jpg',
  },
  {
    quote: 'My placement at Cognizant was a direct result of the placement training I received. The technical workshops and aptitude coaching made all the difference.',
    author: 'Priya D.',
    batch: 'BCA, Batch 2024',
    company: 'Cognizant Technology Solutions',
    role: 'Programmer Analyst',
    avatar: '/images/team/keerthana.jpg',
  },
];

export default function Placements() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setActiveTestimonial(i => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearTimeout(t);
  }, [activeTestimonial]);

  return (
    <>
      <SEOMeta
        title="Placements & Careers — RD National College of Arts and Science"
        description="94% placement rate. ₹6.5 LPA highest package. 2500+ students placed. Top recruiters include Microsoft, Infosys, TCS, Zoho and more. Dedicated Placement Cell."
      />

      {/* ── HERO with animated stats ── */}
      <section style={{
        background: `linear-gradient(145deg, ${NAVY} 0%, #0B1E43 55%, ${NAVY} 100%)`,
        paddingTop: 148, paddingBottom: 80,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '15%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,185,92,0.08) 0%, transparent 65%)' }} className="ambient-glow" />
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#E3B95C 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <ScrollReveal>
            <span className="section-eyebrow">Career & Placements</span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(34px, 4vw, 58px)', color: WHITE, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 20 }}>
              Launching Careers,<br />
              <span style={{ color: GOLD }}>One Success at a Time</span>
            </h1>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 17, color: '#94A3B8', lineHeight: 1.7, maxWidth: 580, margin: '0 auto 56px' }}>
              Our dedicated Placement Cell has been consistently securing top-tier positions for our graduates at leading national and multinational companies.
            </p>
          </ScrollReveal>

          {/* Animated Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, maxWidth: 900, margin: '0 auto' }}>
            {STATS.map((s, i) => {
              const Icon = s.icon;
              return (
                <ScrollReveal key={s.label} delay={i * 0.07}>
                  <div className="dark-glass-card" style={{ borderRadius: 16, padding: '28px 20px', textAlign: 'center', border: `1px solid ${s.color}25` }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <Icon size={20} style={{ color: s.color }} />
                    </div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 32, color: WHITE, lineHeight: 1, marginBottom: 8 }}>
                      <AnimCounter end={s.val} suffix={s.suffix} prefix={s.prefix} />
                    </div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, color: '#64748B' }}>{s.label}</div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TRAINING ROADMAP ── */}
      <section style={{ background: WHITE, padding: '100px 0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <span className="section-eyebrow-dark">Training Program</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(26px, 2.8vw, 42px)', color: NAVY, letterSpacing: '-0.02em' }}>
                Your Placement Journey
              </h2>
            </div>
          </ScrollReveal>

          {/* Horizontal visual roadmap */}
          <div style={{ position: 'relative' }}>
            {/* Connecting line */}
            <div style={{ position: 'absolute', top: 28, left: '12.5%', right: '12.5%', height: 2, background: 'linear-gradient(90deg, #E3B95C, rgba(227,185,92,0.2))', zIndex: 0 }} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, position: 'relative', zIndex: 1 }}>
              {ROADMAP.map((item, i) => (
                <ScrollReveal key={item.step} delay={i * 0.07}>
                  <div style={{ textAlign: 'center' }}>
                    {/* Circle indicator */}
                    <div style={{
                      width: 56, height: 56, borderRadius: '50%',
                      background: i === 0 ? 'linear-gradient(135deg, #E3B95C, #C59B27)' : WHITE,
                      border: `3px solid ${i === 0 ? GOLD : '#E2E8F0'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto 24px',
                      boxShadow: i === 0 ? '0 0 20px rgba(227,185,92,0.35)' : '0 4px 12px rgba(3,15,38,0.06)',
                    }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 14, color: i === 0 ? NAVY : MUTED }}>{item.step}</span>
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, color: GOLD_D, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 8 }}>{item.duration}</div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 17, color: NAVY, marginBottom: 12 }}>{item.title}</h3>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: MUTED, lineHeight: 1.6 }}>{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── RECRUITER WALL ── */}
      <section style={{ background: PARCHMENT, padding: '100px 0', borderBottom: '1px solid #E8E0D0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <span className="section-eyebrow-dark">Our Recruiters</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(26px, 2.8vw, 42px)', color: NAVY, letterSpacing: '-0.02em' }}>
                Top Companies That Hire Our Graduates
              </h2>
            </div>
          </ScrollReveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {RECRUITERS.map((name, i) => (
              <ScrollReveal key={name} delay={i * 0.04}>
                <div className="hover-card-lift" style={{
                  padding: '24px 20px', borderRadius: 12,
                  border: '1px solid #E2E8F0', background: WHITE,
                  textAlign: 'center',
                  fontFamily: 'var(--font-heading)', fontWeight: 700,
                  fontSize: 14, color: NAVY,
                }}>
                  <div style={{ width: 10, height: 3, background: `linear-gradient(90deg, ${GOLD}, ${GOLD_D})`, margin: '0 auto 14px', borderRadius: 2 }} />
                  {name}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background: NAVY, padding: '100px 0', borderBottom: '1px solid rgba(227,185,92,0.1)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, left: -80, fontSize: 400, fontFamily: 'var(--font-serif)', color: 'rgba(227,185,92,0.03)', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>
          "
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <span className="section-eyebrow">Alumni Voices</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(26px, 2.8vw, 42px)', color: WHITE, letterSpacing: '-0.02em' }}>
                Stories of Success
              </h2>
            </div>
          </ScrollReveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <ScrollReveal key={t.author} delay={i * 0.06}>
                <div className="dark-glass-card" style={{ borderRadius: 16, padding: '32px', display: 'flex', flexDirection: 'column', gap: 20, height: '100%' }}>
                  <Quote size={28} style={{ color: GOLD, opacity: 0.6 }} />
                  <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 15, color: '#E2E8F0', lineHeight: 1.75, flex: 1 }}>
                    {t.quote}
                  </p>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 20 }}>
                    <img src={t.avatar} alt={t.author} style={{ width: 46, height: 46, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${GOLD}` }} />
                    <div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15, color: WHITE }}>{t.author}</div>
                      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: '#64748B', marginTop: 2 }}>{t.batch}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: GOLD, marginTop: 4, letterSpacing: '0.04em' }}>{t.role} · {t.company}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: PARCHMENT, padding: '80px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <ScrollReveal>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 36, color: NAVY, letterSpacing: '-0.015em', marginBottom: 16 }}>
              Ready to Begin Your Career Journey?
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15.5, color: MUTED, marginBottom: 36, maxWidth: 460, margin: '0 auto 36px' }}>
              Join our placement program from Day 1 of your studies and get a head start on your career.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/admissions" className="btn-premium-dark" style={{ fontSize: 15, padding: '13px 32px' }}>
                Apply for Admissions <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn-premium-secondary" style={{ color: NAVY, borderColor: '#CBD5E1' }}>
                Contact Placement Cell
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
