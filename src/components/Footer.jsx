import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink, ArrowRight } from 'lucide-react';

const footerLinks = {
  institution: [
    { label: 'About RD National', to: '/about' },
    { label: 'Vision & Mission', to: '/about' },
    { label: 'Leadership Team', to: '/about' },
    { label: 'Accreditations', to: '/about' },
    { label: 'News & Events', to: '/events' },
    { label: 'Campus Life', to: '/campus-life' },
  ],
  academics: [
    { label: 'BCA — Computer Applications', to: '/courses' },
    { label: 'B.Sc Computer Science', to: '/courses' },
    { label: 'B.Sc AI & Data Science', to: '/courses' },
    { label: 'B.Sc Cyber Security', to: '/courses' },
    { label: 'B.Sc Visual Communication', to: '/courses' },
    { label: 'BBA & B.Com Programs', to: '/courses' },
  ],
  resources: [
    { label: 'Student Portal', to: '/portal' },
    { label: 'Fee Payment', to: '/portal' },
    { label: 'Academic Calendar', to: '/portal' },
    { label: 'Exam Results', to: '/portal' },
    { label: 'Library Catalog', to: '/portal' },
    { label: 'Placements Cell', to: '/placements' },
  ],
};

const accreditations = [
  { label: 'NAAC Accredited', grade: 'Grade B+' },
  { label: 'UGC Recognized', grade: '2(f) & 12(B)' },
  { label: 'AICTE Approved', grade: 'All Programs' },
  { label: 'Periyar University', grade: 'Affiliated' },
];

const socialLinks = [
  {
    icon: (props) => (
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    ),
    label: 'Instagram',
    href: '#',
  },
  {
    icon: (props) => (
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    ),
    label: 'Facebook',
    href: '#',
  },
  {
    icon: (props) => (
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
      </svg>
    ),
    label: 'YouTube',
    href: '#',
  },
  {
    icon: (props) => (
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </svg>
    ),
    label: 'LinkedIn',
    href: '#',
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: '#030F26', color: '#E2E8F0', fontFamily: 'var(--font-sans)' }}>
      
      {/* Gold Gradient Top Border */}
      <div style={{ height: 3, background: 'linear-gradient(90deg, #E3B95C 0%, #C59B27 40%, rgba(227,185,92,0.2) 100%)' }} />

      {/* ── Accreditation Trust Bar ── */}
      <div style={{ background: '#010816', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '20px 0' }}>
        <div className="container">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 32,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}>
            {accreditations.map(item => (
              <div key={item.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9.5,
                  fontWeight: 700,
                  color: '#E3B95C',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}>
                  {item.label}
                </span>
                <span style={{ fontSize: 10.5, color: '#64748B', fontFamily: 'var(--font-sans)' }}>
                  {item.grade}
                </span>
              </div>
            ))}
            <div style={{ width: 1, height: 30, background: 'rgba(255,255,255,0.06)', margin: '0 4px' }} />
            <Link
              to="/admissions"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: 12.5,
                color: '#030F26',
                background: 'linear-gradient(135deg, #E3B95C, #C59B27)',
                padding: '7px 18px',
                borderRadius: 6,
                textDecoration: 'none',
              }}
            >
              Admissions Open 2026–27 <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main Footer Columns ── */}
      <div className="container" style={{ padding: '72px 48px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
          gap: 48,
        }}
          className="grid-cols-1 md:grid-cols-2 xl:grid-cols-4"
        >

          {/* Brand Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
              <img src="/images/logo/rd.png" alt="RD National College" style={{ width: 38, height: 38, objectFit: 'contain' }} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: 17,
                  color: '#FFFFFF',
                  letterSpacing: '-0.01em',
                  lineHeight: 1.1,
                }}>
                  RD National College
                </span>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 8.5,
                  color: '#E3B95C',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginTop: 3,
                }}>
                  Arts &amp; Science · Erode
                </span>
              </div>
            </Link>
            
            <p style={{ fontSize: 13.5, color: '#94A3B8', lineHeight: 1.7, maxWidth: 280 }}>
              A premier institution in Erode committed to academic excellence, technology innovation, and holistic career development since 2005.
            </p>

            {/* Address */}
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <MapPin size={14} style={{ color: '#E3B95C', flexShrink: 0, marginTop: 2 }} />
              <span style={{ fontSize: 13, color: '#64748B', lineHeight: 1.6 }}>
                Chinniyampalayam, Karur Main Road,<br />
                Erode – 638 151, Tamil Nadu
              </span>
            </div>

            {/* Contact */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <a href="tel:+917373747474" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#E3B95C'}
                onMouseLeave={e => e.currentTarget.style.color = '#94A3B8'}
              >
                <Phone size={13} style={{ color: '#E3B95C' }} />
                +91 7373 747 474
              </a>
              <a href="mailto:info@rdcollege.in" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#E3B95C'}
                onMouseLeave={e => e.currentTarget.style.color = '#94A3B8'}
              >
                <Mail size={13} style={{ color: '#E3B95C' }} />
                info@rdcollege.in
              </a>
            </div>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: 10 }}>
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#64748B',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(227,185,92,0.1)';
                    e.currentTarget.style.borderColor = 'rgba(227,185,92,0.3)';
                    e.currentTarget.style.color = '#E3B95C';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.color = '#64748B';
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Institution Links */}
          <FooterLinkGroup title="Institution" links={footerLinks.institution} />

          {/* Academics Links */}
          <FooterLinkGroup title="Academics" links={footerLinks.academics} />

          {/* Resources Links */}
          <FooterLinkGroup title="Resources" links={footerLinks.resources} />
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: '#010816' }}>
        <div className="container" style={{ padding: '20px 48px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}>
            <span style={{ fontSize: 12.5, color: '#475569' }}>
              © {year} RD National College of Arts &amp; Science. All rights reserved.
            </span>
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              {['Privacy Policy', 'Terms of Use', 'Anti-Ragging', 'RTI'].map(text => (
                <a key={text} href="#" style={{
                  fontSize: 12, color: '#475569', textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = '#E3B95C'}
                  onMouseLeave={e => e.currentTarget.style.color = '#475569'}
                >
                  {text}
                </a>
              ))}
            </div>
            <span style={{ fontSize: 11.5, color: '#334155' }}>
              Affiliated to Periyar University, Salem
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({ title, links }) {
  return (
    <div>
      <h3 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 13.5,
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        color: '#E3B95C',
        marginBottom: 22,
        paddingBottom: 10,
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        {title}
      </h3>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {links.map(link => (
          <li key={link.label}>
            <Link
              to={link.to}
              style={{
                fontSize: 13.5,
                color: '#94A3B8',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = '#E3B95C';
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = '#94A3B8';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <span style={{ fontSize: 12, color: 'rgba(227,185,92,0.4)' }}>›</span>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
