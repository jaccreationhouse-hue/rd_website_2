import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Code, Cpu, Camera, BarChart3, GraduationCap, BookOpen, Clock, Users, ChevronDown, ChevronUp } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import ScrollReveal from '../components/ScrollReveal';

const NAVY = '#030F26';
const GOLD = '#E3B95C';
const GOLD_D = '#C59B27';
const WHITE = '#FFFFFF';
const MUTED = '#64748B';
const PARCHMENT = '#F5F0E8';

const DEPARTMENTS = [
  {
    id: 'cs',
    icon: Cpu,
    label: 'Computer Science & IT',
    color: '#2563EB',
    bg: 'rgba(37,99,235,0.08)',
  },
  {
    id: 'bca',
    icon: Code,
    label: 'Computer Applications',
    color: '#E3B95C',
    bg: 'rgba(227,185,92,0.08)',
  },
  {
    id: 'viscom',
    icon: Camera,
    label: 'Visual Communication',
    color: '#EF4444',
    bg: 'rgba(239,68,68,0.08)',
  },
  {
    id: 'commerce',
    icon: BarChart3,
    label: 'Commerce & Management',
    color: '#10B981',
    bg: 'rgba(16,185,129,0.08)',
  },
  {
    id: 'cdf',
    icon: GraduationCap,
    label: 'Costume Design & Fashion',
    color: '#8B5CF6',
    bg: 'rgba(139,92,246,0.08)',
  },
];

const PROGRAMS = [
  {
    deptId: 'bca',
    slug: 'bca',
    name: 'Bachelor of Computer Applications',
    short: 'BCA',
    duration: '3 Years',
    intake: 60,
    desc: 'Industry-focused full-stack application development program with Apple Developer Academy integration. Covers software engineering, database management, and web application development.',
    highlights: ['Apple Developer Certification', 'Full-Stack JS/TS Specialization', 'Stark Industries Lab Access', 'Direct Zoho Recruiter Link'],
    affiliation: 'Periyar University',
    image: '/images/life at rd/lib4.jpg',
  },
  {
    deptId: 'cs',
    slug: 'bsc-cs',
    name: 'B.Sc Computer Science',
    short: 'B.Sc CS',
    duration: '3 Years',
    intake: 60,
    desc: 'Foundational computer science program covering algorithms, data structures, operating systems, networking, and modern software development practices.',
    highlights: ['Microsoft Azure Labs', 'Networking & OS Labs', 'Competitive Programming', 'Industry Hackathons'],
    affiliation: 'Periyar University',
    image: '/images/life at rd/stark.jpg',
  },
  {
    deptId: 'cs',
    slug: 'bsc-ai-ds',
    name: 'B.Sc Artificial Intelligence & Data Science',
    short: 'B.Sc AI & DS',
    duration: '3 Years',
    intake: 60,
    desc: 'Cutting-edge program in machine learning, deep learning, data analytics, and AI model development. Co-designed with industry partners for real-world relevance.',
    highlights: ['Python & TensorFlow Curriculum', 'GPU-Enabled AI Labs', 'Real Dataset Projects', 'Industry AI Certifications'],
    affiliation: 'Periyar University',
    image: '/images/life at rd/stark.jpg',
  },
  {
    deptId: 'cs',
    slug: 'bsc-cyber-security',
    name: 'B.Sc Cyber Security',
    short: 'B.Sc CyberSec',
    duration: '3 Years',
    intake: 30,
    desc: 'Advanced cyber security program covering ethical hacking, network defense, cryptography, and digital forensics. Hands-on red-team vs blue-team lab environments.',
    highlights: ['Red-Team Lab Access', 'CEH Alignment', 'Network Security Drills', 'Digital Forensics Suite'],
    affiliation: 'Periyar University',
    image: '/images/life at rd/stark.jpg',
  },
  {
    deptId: 'viscom',
    slug: 'bsc-viscom',
    name: 'B.Sc Visual Communication',
    short: 'B.Sc VisCom',
    duration: '3 Years',
    intake: 60,
    desc: 'Creative program developing visual storytellers through photography, filmmaking, graphic design, and media production. Access to professional studio equipment.',
    highlights: ['Pro Photography Studios', 'Cinema-Grade Camera Rigs', 'Post-Production Suite', 'Annual Media Showcase'],
    affiliation: 'Periyar University',
    image: '/images/life at rd/cdf.jpg',
  },
  {
    deptId: 'commerce',
    slug: 'bba',
    name: 'Bachelor of Business Administration',
    short: 'BBA',
    duration: '3 Years',
    intake: 60,
    desc: 'Comprehensive business management program covering marketing, finance, HR, operations, and entrepreneurship. Integrates live case studies and industry guest sessions.',
    highlights: ['Mock Stock Market Lab', 'Industry Guest Lectures', 'Internship Partnerships', 'Management Simulations'],
    affiliation: 'Periyar University',
    image: '/images/life at rd/boardgame.jpg',
  },
  {
    deptId: 'commerce',
    slug: 'bcom',
    name: 'B.Com (Regular)',
    short: 'B.Com',
    duration: '3 Years',
    intake: 60,
    desc: 'Core commerce program with financial accounting, business law, taxation, and economics. Prepares students for CA-intermediate and corporate accounting careers.',
    highlights: ['GST & Taxation Training', 'Tally & ERP Software', 'CA Inter Pathway', 'Corporate Accounting Prep'],
    affiliation: 'Periyar University',
    image: '/images/life at rd/boardgame.jpg',
  },
  {
    deptId: 'commerce',
    slug: 'bcom-ca',
    name: 'B.Com (Computer Applications)',
    short: 'B.Com CA',
    duration: '3 Years',
    intake: 60,
    desc: 'Hybrid commerce and technology program combining accounting skills with software proficiency. Graduates are prized by IT-finance firms and consultancies.',
    highlights: ['SAP Business One Access', 'Accounting Software Suite', 'Fintech Awareness', 'Dual Career Pathways'],
    affiliation: 'Periyar University',
    image: '/images/life at rd/boardgame.jpg',
  },
  {
    deptId: 'commerce',
    slug: 'bcom-pa',
    name: 'B.Com (Professional Accounting)',
    short: 'B.Com PA',
    duration: '3 Years',
    intake: 60,
    desc: 'Advanced commerce program with professional accounting standards and corporate governance focus. Designed for top corporate and finance sector placements.',
    highlights: ['CMA Foundation Alignment', 'Corporate Finance Focus', 'Audit & Compliance Labs', 'Bank Interview Coaching'],
    affiliation: 'Periyar University',
    image: '/images/life at rd/boardgame.jpg',
  },
  {
    deptId: 'cdf',
    slug: 'bsc-cdf',
    name: 'B.Sc Costume Design & Fashion',
    short: 'B.Sc CDF',
    duration: '3 Years',
    intake: 30,
    desc: 'Creative fashion design program covering pattern making, textile science, garment construction, and fashion communication. Annual showcase events and industry visits.',
    highlights: ['Design Studio Access', 'Textile Science Labs', 'Annual Fashion Show', 'Industry Mentorship'],
    affiliation: 'Periyar University',
    image: '/images/life at rd/cdf.jpg',
  },
];

function ProgramCard({ program, deptColor }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="hover-card-lift" style={{
      borderRadius: 14,
      border: '1px solid #E2E8F0',
      background: WHITE,
      overflow: 'hidden',
      transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
    }}>
      {/* Image */}
      <Link to={`/courses/${program.slug}`} style={{ display: 'block', height: 180, overflow: 'hidden', position: 'relative' }}>
        <img src={program.image} alt={program.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
          className="hover:scale-105"
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(3,15,38,0.6), transparent)' }} />
        <span style={{
          position: 'absolute', top: 14, left: 14,
          fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 700,
          color: NAVY, background: GOLD,
          padding: '4px 10px', borderRadius: 4,
          textTransform: 'uppercase', letterSpacing: '0.05em',
        }}>
          {program.short}
        </span>
      </Link>

      {/* Content */}
      <div style={{ padding: '22px 22px 0' }}>
        <Link to={`/courses/${program.slug}`} style={{ textDecoration: 'none' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 16.5, color: NAVY, marginBottom: 8, lineHeight: 1.3 }}
            onMouseEnter={e => e.currentTarget.style.color = GOLD_D}
            onMouseLeave={e => e.currentTarget.style.color = NAVY}
          >
            {program.name}
          </h3>
        </Link>

        <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: MUTED }}>
            <Clock size={12} style={{ color: GOLD_D }} /> {program.duration}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: MUTED }}>
            <Users size={12} style={{ color: GOLD_D }} /> {program.intake} seats
          </span>
        </div>

        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: MUTED, lineHeight: 1.65, marginBottom: 14 }}>
          {program.desc}
        </p>
      </div>

      {/* Expandable highlights */}
      {expanded && (
        <div style={{ padding: '0 22px 14px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: NAVY, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>
            Key Highlights
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {program.highlights.map(h => (
              <div key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 7, fontSize: 12.5, color: NAVY, fontFamily: 'var(--font-sans)', fontWeight: 500 }}>
                <CheckCircle size={13} style={{ color: GOLD, flexShrink: 0, marginTop: 2 }} />
                {h}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{ padding: '14px 22px', borderTop: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button
          onClick={() => setExpanded(e => !e)}
          style={{
            display: 'flex', alignItems: 'center', gap: 5,
            fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 13,
            color: GOLD_D, background: 'none', border: 'none', cursor: 'pointer', padding: 0,
          }}
        >
          {expanded ? 'Show Less' : 'Key Highlights'}
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        <Link to={`/courses/${program.slug}`} style={{
          display: 'flex', alignItems: 'center', gap: 5,
          fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 13,
          color: NAVY, textDecoration: 'none',
          padding: '7px 14px', borderRadius: 7,
          background: 'linear-gradient(135deg, #E3B95C, #C59B27)',
          boxShadow: '0 4px 10px rgba(197,155,39,0.25)',
          transition: 'transform 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'none'}
        >
          Details <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
}

export default function Courses() {
  const [activeDept, setActiveDept] = useState('all');

  const filtered = activeDept === 'all'
    ? PROGRAMS
    : PROGRAMS.filter(p => p.deptId === activeDept);

  const activeDeptData = DEPARTMENTS.find(d => d.id === activeDept);

  return (
    <>
      <SEOMeta
        title="Courses & Programmes — RD National College of Arts and Science"
        description="Explore BCA, B.Sc Computer Science, B.Sc AI & Data Science, B.Sc Cyber Security, B.Sc Visual Communication, BBA, B.Com programs at RD National College, Erode."
      />

      {/* ── HERO ── */}
      <section style={{
        background: `linear-gradient(145deg, ${NAVY} 0%, #0B1E43 55%, ${NAVY} 100%)`,
        paddingTop: 148, paddingBottom: 80,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#E3B95C 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <ScrollReveal>
            <span className="section-eyebrow">Academics</span>
            <h1 style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 800,
              fontSize: 'clamp(34px, 4vw, 58px)',
              color: WHITE,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginBottom: 20,
            }}>
              Courses &amp; Programmes
            </h1>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 17, color: '#94A3B8', lineHeight: 1.7, maxWidth: 580, margin: '0 auto 44px' }}>
              10 industry-oriented undergraduate programs across 5 departments. All affiliated to Periyar University, Salem.
            </p>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap' }}>
              {[{ val: '10+', label: 'Programs' }, { val: '5', label: 'Departments' }, { val: '500+', label: 'Annual Intake' }, { val: '3 Yrs', label: 'UG Duration' }].map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 28, color: GOLD }}>{s.val}</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, color: '#64748B', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── DEPARTMENT FILTER PILLS ── */}
      <section style={{ background: WHITE, padding: '0', borderBottom: '2px solid #E2E8F0', position: 'sticky', top: 60, zIndex: 50, boxShadow: '0 4px 12px rgba(3,15,38,0.04)' }}>
        <div className="container">
          <div style={{ display: 'flex', overflowX: 'auto', gap: 10, padding: '18px 0' }} className="no-scrollbar">
            <button
              onClick={() => setActiveDept('all')}
              className={`filter-pill ${activeDept === 'all' ? 'filter-pill-active' : 'filter-pill-inactive'}`}
            >
              All Programs ({PROGRAMS.length})
            </button>
            {DEPARTMENTS.map(dept => {
              const Icon = dept.icon;
              const count = PROGRAMS.filter(p => p.deptId === dept.id).length;
              return (
                <button
                  key={dept.id}
                  onClick={() => setActiveDept(dept.id)}
                  className={`filter-pill ${activeDept === dept.id ? 'filter-pill-active' : 'filter-pill-inactive'}`}
                >
                  <Icon size={14} />
                  {dept.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PROGRAMS GRID ── */}
      <section style={{ background: PARCHMENT, padding: '80px 0 120px', minHeight: '60vh' }}>
        <div className="container">

          {/* Active department header */}
          {activeDept !== 'all' && activeDeptData && (
            <ScrollReveal>
              <div style={{ marginBottom: 48, display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: activeDeptData.bg,
                  border: `2px solid ${activeDeptData.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <activeDeptData.icon size={24} style={{ color: activeDeptData.color }} />
                </div>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 30, color: NAVY, letterSpacing: '-0.015em' }}>
                    {activeDeptData.label}
                  </h2>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: MUTED }}>
                    {filtered.length} program{filtered.length !== 1 ? 's' : ''} available
                  </p>
                </div>
              </div>
            </ScrollReveal>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {filtered.map((program, i) => {
              const dept = DEPARTMENTS.find(d => d.id === program.deptId);
              return (
                <ScrollReveal key={program.name} delay={i * 0.04}>
                  <ProgramCard program={program} deptColor={dept?.color || GOLD} />
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: NAVY, padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#E3B95C 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <ScrollReveal>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 36, color: WHITE, letterSpacing: '-0.015em', marginBottom: 16 }}>
              Ready to Choose Your Program?
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15.5, color: '#94A3B8', marginBottom: 36, maxWidth: 480, margin: '0 auto 36px' }}>
              Our counsellors can help you pick the right program based on your interests, strengths, and career goals.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/admissions" className="btn-premium-primary" style={{ fontSize: 15, padding: '13px 32px' }}>
                Apply Now <ArrowRight size={15} />
              </Link>
              <a href="https://wa.me/917373747474" target="_blank" rel="noopener noreferrer" className="btn-premium-white" style={{ fontSize: 15, padding: '13px 28px' }}>
                💬 Talk to Counsellor
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
