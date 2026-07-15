import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User, FileText, Calendar, BookOpen, Download, Database,
  ExternalLink, ChevronDown, ChevronUp, ArrowRight, Shield,
  LayoutGrid, Wifi, BookMarked, BarChart3, Lock
} from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import ScrollReveal from '../components/ScrollReveal';

const NAVY = '#030F26';
const GOLD = '#E3B95C';
const GOLD_D = '#C59B27';
const WHITE = '#FFFFFF';
const MUTED = '#64748B';
const PARCHMENT = '#F5F0E8';

const PORTAL_TILES = [
  {
    icon: User,
    label: 'Student Dashboard',
    sub: 'Attendance, Circulars & Results',
    href: 'https://erp.rdcollege.in',
    color: '#2563EB',
    bg: 'rgba(37,99,235,0.08)',
    external: true,
  },
  {
    icon: BarChart3,
    label: 'Exam Results',
    sub: 'Semester-wise Grade Reports',
    href: 'https://results.rdcollege.in',
    color: '#10B981',
    bg: 'rgba(16,185,129,0.08)',
    external: true,
  },
  {
    icon: BookMarked,
    label: 'Library Catalog',
    sub: 'Search 20,000+ Reference Books',
    href: 'https://library.rdcollege.in',
    color: '#E3B95C',
    bg: 'rgba(227,185,92,0.08)',
    external: true,
  },
  {
    icon: Wifi,
    label: 'Campus Wi-Fi',
    sub: 'Network Registration & Access',
    href: 'https://wifi.rdcollege.in',
    color: '#8B5CF6',
    bg: 'rgba(139,92,246,0.08)',
    external: true,
  },
  {
    icon: FileText,
    label: 'Fee Payment',
    sub: 'Online Tuition & Hostel Fees',
    href: 'https://fees.rdcollege.in',
    color: '#EF4444',
    bg: 'rgba(239,68,68,0.08)',
    external: true,
  },
  {
    icon: Calendar,
    label: 'Academic Calendar',
    sub: 'Exam Dates, Holidays & Events',
    href: '#downloads',
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.08)',
    external: false,
  },
];

const DOWNLOADS = [
  { category: 'Syllabi', items: [
    { name: 'BCA Syllabus 2024–27', type: 'PDF', size: '2.1 MB' },
    { name: 'B.Sc Computer Science Syllabus', type: 'PDF', size: '1.8 MB' },
    { name: 'B.Sc AI & Data Science Syllabus', type: 'PDF', size: '2.3 MB' },
    { name: 'B.Sc Cyber Security Syllabus', type: 'PDF', size: '1.9 MB' },
    { name: 'B.Sc Visual Communication Syllabus', type: 'PDF', size: '1.6 MB' },
    { name: 'BBA & B.Com Syllabi', type: 'PDF', size: '2.0 MB' },
  ]},
  { category: 'Forms & Documents', items: [
    { name: 'Admission Application Form', type: 'PDF', size: '450 KB' },
    { name: 'Transfer Certificate Request Form', type: 'PDF', size: '280 KB' },
    { name: 'Scholarship Application Form', type: 'PDF', size: '380 KB' },
    { name: 'Migration Certificate Form', type: 'PDF', size: '260 KB' },
    { name: 'Study Certificate Request', type: 'PDF', size: '220 KB' },
  ]},
  { category: 'Brochures', items: [
    { name: 'RD National College Prospectus 2026–27', type: 'PDF', size: '8.2 MB' },
    { name: 'Department-wise Course Brochure', type: 'PDF', size: '4.1 MB' },
    { name: 'Placement Report 2024–25', type: 'PDF', size: '3.6 MB' },
    { name: 'Fee Structure 2026–27', type: 'PDF', size: '560 KB' },
  ]},
];

const COMPLIANCE = [
  { title: 'Anti-Ragging Policy', desc: "RD National College maintains a strict zero-tolerance anti-ragging policy. All incidents can be reported to the Principal's office or via the national helpline 1800-180-5522." },
  { title: 'Grievance Redressal', desc: 'A dedicated Grievance Redressal Committee addresses student complaints formally. Students can submit grievances in writing or via the ERP portal under the "Grievances" section.' },
  { title: 'Right to Information (RTI)', desc: 'RTI applications may be submitted to the Public Information Officer. Physical submissions are accepted at the college office. Response is provided within 30 working days.' },
  { title: 'UGC & Regulatory Compliance', desc: 'The college maintains full compliance with UGC, AICTE, and Periyar University regulations. Updated regulatory disclosures are available at the administrative office.' },
];

function AccordionItem({ title, desc }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: '1px solid #E2E8F0', borderRadius: 10, overflow: 'hidden', marginBottom: 10 }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{ width: '100%', background: open ? NAVY : WHITE, border: 'none', cursor: 'pointer', padding: '16px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'background 0.2s' }}
      >
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15, color: open ? GOLD : NAVY }}>{title}</span>
        {open ? <ChevronUp size={16} style={{ color: GOLD }} /> : <ChevronDown size={16} style={{ color: MUTED }} />}
      </button>
      {open && (
        <div style={{ padding: '16px 22px', background: '#FAFBFC', borderTop: '1px solid #E2E8F0' }}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: MUTED, lineHeight: 1.7 }}>{desc}</p>
        </div>
      )}
    </div>
  );
}

export default function PortalHub() {
  const [activeDownload, setActiveDownload] = useState('Syllabi');

  return (
    <>
      <SEOMeta
        title="Student Portal Hub — RD National College of Arts and Science"
        description="Access student portals, download syllabi, forms, and brochures, check exam results, library catalog, and campus Wi-Fi at RD National College."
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
            <span className="section-eyebrow">Student Services</span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(32px, 4vw, 52px)', color: WHITE, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 20 }}>
              Student Portal Hub
            </h1>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, color: '#94A3B8', lineHeight: 1.7, maxWidth: 520, margin: '0 auto' }}>
              One central hub for all student services — ERP, results, library, fee payment, downloads, and compliance information.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── PORTAL LAUNCHER GRID ── */}
      <section style={{ background: WHITE, padding: '80px 0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 52 }}>
              <span className="section-eyebrow-dark">Quick Access</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(24px, 2.5vw, 38px)', color: NAVY, letterSpacing: '-0.02em' }}>
                Student Portals
              </h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, color: MUTED, marginTop: 12 }}>All portals require your student credentials. Contact the IT cell if you face login issues.</p>
            </div>
          </ScrollReveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {PORTAL_TILES.map((tile, i) => {
              const Icon = tile.icon;
              const Tag = tile.external ? 'a' : 'button';
              const extraProps = tile.external ? { href: tile.href, target: '_blank', rel: 'noopener noreferrer' } : { onClick: () => document.getElementById('downloads-section')?.scrollIntoView({ behavior: 'smooth' }) };
              return (
                <ScrollReveal key={tile.label} delay={i * 0.05}>
                  <Tag {...extraProps} className="portal-tile" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, padding: '28px', borderRadius: 16, border: '1px solid #E2E8F0', background: WHITE, textDecoration: 'none', cursor: 'pointer', transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = tile.color; e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 20px 40px rgba(3,15,38,0.1), 0 0 0 1px ${tile.color}25`; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <div style={{ width: 52, height: 52, borderRadius: 14, background: tile.bg, border: `1px solid ${tile.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={24} style={{ color: tile.color }} />
                      </div>
                      {tile.external && <ExternalLink size={14} style={{ color: '#CBD5E1' }} />}
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 17, color: NAVY, marginBottom: 6 }}>{tile.label}</div>
                      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: MUTED }}>{tile.sub}</div>
                    </div>
                  </Tag>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── DOWNLOADS SECTION ── */}
      <section id="downloads-section" style={{ background: PARCHMENT, padding: '100px 0', borderBottom: '1px solid #E8E0D0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 52 }}>
              <span className="section-eyebrow-dark">Resources</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(24px, 2.5vw, 38px)', color: NAVY, letterSpacing: '-0.02em' }}>
                Downloads &amp; Documents
              </h2>
            </div>
          </ScrollReveal>

          {/* Category tabs */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 36, flexWrap: 'wrap' }}>
            {DOWNLOADS.map(d => (
              <button
                key={d.category}
                onClick={() => setActiveDownload(d.category)}
                className={`filter-pill ${activeDownload === d.category ? 'filter-pill-active' : 'filter-pill-inactive'}`}
              >
                {d.category}
              </button>
            ))}
          </div>

          {/* File list */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
            {DOWNLOADS.find(d => d.category === activeDownload)?.items.map((item, i) => (
              <ScrollReveal key={item.name} delay={i * 0.04}>
                <div className="hover-card-lift" style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '18px 22px',
                  borderRadius: 12,
                  border: '1px solid #E2E8F0',
                  background: WHITE,
                }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div style={{ width: 40, height: 40, borderRadius: 9, background: 'rgba(227,185,92,0.1)', border: '1px solid rgba(227,185,92,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <FileText size={18} style={{ color: GOLD_D }} />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: 14, color: NAVY, marginBottom: 3 }}>{item.name}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: MUTED, letterSpacing: '0.04em' }}>{item.type} · {item.size}</div>
                    </div>
                  </div>
                  <button
                    style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      padding: '8px 16px', borderRadius: 8,
                      background: 'linear-gradient(135deg, #E3B95C, #C59B27)',
                      border: 'none', cursor: 'pointer',
                      fontFamily: 'var(--font-heading)', fontSize: 12, fontWeight: 700, color: NAVY,
                      whiteSpace: 'nowrap',
                      boxShadow: '0 4px 10px rgba(197,155,39,0.2)',
                    }}
                  >
                    <Download size={13} />
                    Download
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPLIANCE SECTION ── */}
      <section style={{ background: WHITE, padding: '80px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 72, alignItems: 'start' }}>
            <ScrollReveal>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(227,185,92,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Shield size={22} style={{ color: GOLD_D }} />
                </div>
                <span className="section-eyebrow-dark" style={{ margin: 0 }}>Compliance</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 32, color: NAVY, letterSpacing: '-0.015em', marginBottom: 16 }}>
                Policies &amp; Regulations
              </h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, color: MUTED, lineHeight: 1.7 }}>
                RD National College is committed to full transparency and regulatory compliance. All institutional policies are available to students and parents on request.
              </p>
            </ScrollReveal>

            <div>
              {COMPLIANCE.map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 0.04}>
                  <AccordionItem title={item.title} desc={item.desc} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: NAVY, padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#E3B95C 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <ScrollReveal>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 34, color: WHITE, letterSpacing: '-0.015em', marginBottom: 16 }}>
              Need Help? We're Available
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: '#94A3B8', marginBottom: 36, maxWidth: 420, margin: '0 auto 36px' }}>
              Our IT Cell and administrative staff are available during office hours to assist with any portal access issues.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn-premium-primary" style={{ fontSize: 14, padding: '12px 28px' }}>
                Contact Admin Office <ArrowRight size={14} />
              </Link>
              <a href="tel:+917373747474" className="btn-premium-secondary" style={{ fontSize: 14, padding: '12px 26px' }}>
                Call: +91 7373 747 474
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
