import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronDown, GraduationCap, BookOpen, Users, Building2, LayoutGrid, Briefcase } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

/* ─── Mega-nav item definitions ─── */
const megaNavItems = [
  {
    label: 'Home',
    to: '/',
    mega: false,
  },
  {
    label: 'About',
    to: '/about',
    mega: false,
  },
  {
    label: 'Academics',
    mega: true,
    panels: [
      {
        heading: 'Departments',
        links: [
          { label: 'Computer Applications (BCA)', to: '/courses/bca', tag: '3 Yrs' },
          { label: 'Computer Science & IT', to: '/courses/bsc-cs', tag: 'B.Sc' },
          { label: 'Artificial Intelligence & DS', to: '/courses/bsc-ai-ds', tag: 'B.Sc' },
          { label: 'Cyber Security', to: '/courses/bsc-cyber-security', tag: 'B.Sc' },
          { label: 'Visual Communication', to: '/courses/bsc-viscom', tag: 'B.Sc' },
        ],
      },
      {
        heading: 'Commerce & Management',
        links: [
          { label: 'Business Administration', to: '/courses/bba', tag: 'BBA' },
          { label: 'Commerce (Regular)', to: '/courses/bcom', tag: 'B.Com' },
          { label: 'Commerce (CA)', to: '/courses/bcom-ca', tag: 'B.Com' },
          { label: 'Commerce (Professional)', to: '/courses/bcom-pa', tag: 'B.Com' },
          { label: 'Costume Design & Fashion', to: '/courses/bsc-cdf', tag: 'B.Sc' },
        ],
      },
    ],
    cta: { label: 'View All Programs →', to: '/courses' },
  },
  {
    label: 'Admissions',
    mega: true,
    panels: [
      {
        heading: 'Admission Process',
        links: [
          { label: 'How to Apply', to: '/admissions', icon: GraduationCap },
          { label: 'Eligibility Criteria', to: '/admissions', icon: BookOpen },
          { label: 'Fee Structure', to: '/admissions', icon: LayoutGrid },
          { label: 'Scholarships & Aid', to: '/admissions', icon: Users },
        ],
      },
      {
        heading: 'Key Dates 2026–27',
        links: [
          { label: 'Application Open: July 2026', to: '/admissions' },
          { label: 'Counselling: July 15–30', to: '/admissions' },
          { label: 'Classes Begin: August 3', to: '/admissions' },
        ],
      },
    ],
    cta: { label: 'Apply Now →', to: '/admissions', highlight: true },
  },
  {
    label: 'Placements',
    to: '/placements',
    mega: false,
  },
  {
    label: 'Campus Life',
    to: '/campus-life',
    mega: false,
  },
  {
    label: 'Contact',
    to: '/contact',
    mega: false,
  },
];

/* ─── Mega Dropdown Panel ─── */
function MegaPanel({ item, isOpen, onClose }) {
  if (!item.mega) return null;
  return (
    <div
      style={{
        position: 'absolute',
        top: 'calc(100% + 12px)',
        left: '50%',
        transform: isOpen ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(-10px)',
        opacity: isOpen ? 1 : 0,
        visibility: isOpen ? 'visible' : 'hidden',
        pointerEvents: isOpen ? 'all' : 'none',
        zIndex: 300,
        minWidth: 560,
        borderRadius: 16,
        background: '#FFFFFF',
        border: '1px solid rgba(3, 15, 38, 0.08)',
        boxShadow: '0 30px 60px -20px rgba(3, 15, 38, 0.25), 0 0 0 1px rgba(227, 185, 92, 0.1)',
        overflow: 'hidden',
        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Gold accent top line */}
      <div style={{ height: 3, background: 'linear-gradient(90deg, #E3B95C, #C59B27, transparent)' }} />
      
      <div style={{ padding: '28px 32px', display: 'grid', gridTemplateColumns: `repeat(${item.panels.length}, 1fr)`, gap: 40 }}>
        {item.panels.map((panel) => (
          <div key={panel.heading}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              fontWeight: 700,
              color: '#94A3B8',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: 16,
              paddingBottom: 10,
              borderBottom: '1px solid #F1F5F9',
            }}>
              {panel.heading}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {panel.links.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={onClose}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    borderRadius: 8,
                    fontFamily: 'var(--font-sans)',
                    fontSize: 13.5,
                    fontWeight: 500,
                    color: '#334155',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(227, 185, 92, 0.07)';
                    e.currentTarget.style.color = '#030F26';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#334155';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  <span>{link.label}</span>
                  {link.tag && (
                    <span style={{
                      fontSize: 9.5,
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      color: '#E3B95C',
                      backgroundColor: 'rgba(227, 185, 92, 0.1)',
                      padding: '2px 8px',
                      borderRadius: 4,
                      letterSpacing: '0.05em',
                    }}>{link.tag}</span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* CTA Footer */}
      {item.cta && (
        <div style={{
          padding: '16px 32px',
          borderTop: '1px solid #F1F5F9',
          background: '#FAFBFC',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <span style={{ fontSize: 12.5, color: '#94A3B8', fontFamily: 'var(--font-sans)' }}>
            Periyar University Affiliated · NAAC Accredited
          </span>
          <Link
            to={item.cta.to}
            onClick={onClose}
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: 13.5,
              color: item.cta.highlight ? '#FFFFFF' : '#E3B95C',
              textDecoration: 'none',
              padding: item.cta.highlight ? '8px 20px' : '0',
              borderRadius: item.cta.highlight ? 8 : 0,
              background: item.cta.highlight ? 'linear-gradient(135deg, #E3B95C, #C59B27)' : 'transparent',
            }}
          >
            {item.cta.label}
          </Link>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMega, setOpenMega] = useState(null);
  const location = useLocation();
  const headerRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMega(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Close mega menu on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMega(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <>
      <header ref={headerRef} style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200 }}>
        
        {/* ── Utility Bar (top strip) ── */}
        <div style={{
          height: scrolled ? 0 : 38,
          overflow: 'hidden',
          background: '#010816',
          borderBottom: '1px solid rgba(227, 185, 92, 0.1)',
          transition: 'height 0.3s ease',
        }}>
          <div className="container" style={{
            height: 38,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <div style={{ display: 'flex', gap: 28 }}>
              <a href="tel:+917373747474" style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: 12, color: '#94A3B8', textDecoration: 'none',
                fontFamily: 'var(--font-sans)',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = '#E3B95C'}
                onMouseLeave={e => e.currentTarget.style.color = '#94A3B8'}
              >
                <Phone size={11} style={{ color: '#E3B95C' }} />
                +91 7373 747 474
              </a>
              <a href="mailto:info@rdcollege.in" style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: 12, color: '#94A3B8', textDecoration: 'none',
                fontFamily: 'var(--font-sans)',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = '#E3B95C'}
                onMouseLeave={e => e.currentTarget.style.color = '#94A3B8'}
              >
                <Mail size={11} style={{ color: '#E3B95C' }} />
                info@rdcollege.in
              </a>
            </div>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              {['NAAC Accredited', 'UGC Recognized', 'Periyar University'].map(tag => (
                <span key={tag} style={{
                  fontSize: 10, color: '#64748B',
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.05em',
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Main Navigation Bar ── */}
        <div style={{
          background: scrolled ? 'rgba(3, 15, 38, 0.97)' : 'rgba(3, 15, 38, 0.88)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(227, 185, 92, 0.15)',
          transition: 'all 0.3s ease',
          boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.25)' : 'none',
        }}>
          <div className="container">
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: scrolled ? 60 : 70,
              transition: 'height 0.3s ease',
            }}>

              {/* Logo */}
              <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
                <img src="/images/logo/rd.png" alt="RD National College Logo"
                  style={{ width: scrolled ? 34 : 40, height: scrolled ? 34 : 40, objectFit: 'contain', transition: 'all 0.3s ease' }}
                />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: scrolled ? 15 : 16.5,
                    color: '#FFFFFF',
                    letterSpacing: '-0.01em',
                    lineHeight: 1.1,
                    transition: 'font-size 0.3s ease',
                  }}>
                    RD National College
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    fontSize: 8.5,
                    color: '#E3B95C',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginTop: 2,
                  }}>
                    Arts &amp; Science · Erode
                  </span>
                </div>
              </Link>

              {/* Desktop Nav */}
              <nav className="hidden lg:flex items-center gap-1" style={{ position: 'relative' }}>
                {megaNavItems.map((item) => (
                  <div key={item.label} style={{ position: 'relative' }}>
                    {item.mega ? (
                      <>
                        <button
                          onClick={() => setOpenMega(openMega === item.label ? null : item.label)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 4,
                            padding: '8px 12px',
                            background: 'none',
                            border: 'none',
                            fontFamily: 'var(--font-sans)',
                            fontWeight: 500,
                            fontSize: 13.5,
                            color: openMega === item.label ? '#E3B95C' : '#E2E8F0',
                            cursor: 'pointer',
                            borderRadius: 6,
                            transition: 'color 0.2s ease',
                          }}
                          className="premium-nav-link"
                        >
                          {item.label}
                          <ChevronDown
                            size={13}
                            style={{
                              transform: openMega === item.label ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.25s ease',
                              color: '#E3B95C',
                            }}
                          />
                        </button>
                        <MegaPanel
                          item={item}
                          isOpen={openMega === item.label}
                          onClose={() => setOpenMega(null)}
                        />
                      </>
                    ) : (
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        style={({ isActive }) => ({
                          padding: '8px 12px',
                          fontFamily: 'var(--font-sans)',
                          fontWeight: isActive ? 600 : 500,
                          fontSize: 13.5,
                          color: isActive ? '#E3B95C' : '#E2E8F0',
                          textDecoration: 'none',
                          whiteSpace: 'nowrap',
                          borderRadius: 6,
                          transition: 'color 0.2s ease',
                        })}
                        className={({ isActive }) =>
                          `premium-nav-link ${isActive ? 'premium-nav-link-active' : ''}`
                        }
                      >
                        {item.label}
                      </NavLink>
                    )}
                  </div>
                ))}
              </nav>

              {/* Desktop Right CTAs */}
              <div className="hidden lg:flex items-center gap-3">
                <Link
                  to="/portal"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    fontFamily: 'var(--font-sans)',
                    fontSize: 13,
                    fontWeight: 500,
                    color: '#E2E8F0',
                    textDecoration: 'none',
                    padding: '7px 14px',
                    borderRadius: 6,
                    border: '1px solid rgba(255,255,255,0.12)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#E3B95C'; e.currentTarget.style.color = '#E3B95C'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#E2E8F0'; }}
                >
                  <LayoutGrid size={13} style={{ color: '#E3B95C' }} />
                  Portal
                </Link>
                <Link
                  to="/admissions"
                  className="btn-premium-primary"
                  style={{ padding: '8px 20px', fontSize: '13px', borderRadius: '7px' }}
                >
                  Apply Now
                </Link>
              </div>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex lg:hidden items-center"
                style={{
                  background: 'none', border: 'none',
                  padding: 8, cursor: 'pointer', color: '#FFFFFF',
                }}
                aria-label="Toggle navigation"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* ── Full-Screen Mobile Menu ── */}
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 199,
        background: '#030F26',
        transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
      }}>
        {/* Top padding for header */}
        <div style={{ paddingTop: 88 }} />

        {/* Nav items */}
        <nav style={{ padding: '24px 28px', flex: 1 }}>
          {megaNavItems.map((item, i) => (
            <div key={item.label}>
              {item.mega ? (
                <div style={{ marginBottom: 8 }}>
                  <div style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    fontSize: 22,
                    color: '#E3B95C',
                    padding: '14px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    marginBottom: 12,
                  }}>
                    {item.label}
                  </div>
                  {item.panels.map(panel => (
                    <div key={panel.heading} style={{ marginBottom: 16 }}>
                      <div style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        color: '#64748B',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        marginBottom: 8,
                      }}>
                        {panel.heading}
                      </div>
                      {panel.links.map(link => (
                        <Link
                          key={link.label}
                          to={link.to}
                          onClick={() => setMobileOpen(false)}
                          style={{
                            display: 'block',
                            padding: '9px 12px',
                            fontFamily: 'var(--font-sans)',
                            fontSize: 15,
                            color: '#CBD5E1',
                            textDecoration: 'none',
                            borderRadius: 8,
                          }}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  style={({ isActive }) => ({
                    display: 'block',
                    padding: '14px 0',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: 22,
                    color: isActive ? '#E3B95C' : '#E2E8F0',
                    textDecoration: 'none',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                  })}
                >
                  {item.label}
                </NavLink>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile CTA Footer */}
        <div style={{ padding: '24px 28px', background: '#010816', borderTop: '1px solid rgba(227,185,92,0.15)' }}>
          <Link
            to="/admissions"
            className="btn-premium-primary"
            onClick={() => setMobileOpen(false)}
            style={{ display: 'flex', justifyContent: 'center', width: '100%', marginBottom: 16 }}
          >
            Apply Now — Admissions 2026–27
          </Link>
          <div style={{ display: 'flex', gap: 20, justifyContent: 'center' }}>
            <a href="tel:+917373747474" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#94A3B8', textDecoration: 'none', fontSize: 13, fontFamily: 'var(--font-sans)' }}>
              <Phone size={13} style={{ color: '#E3B95C' }} />
              +91 7373 747 474
            </a>
            <a href="mailto:info@rdcollege.in" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#94A3B8', textDecoration: 'none', fontSize: 13, fontFamily: 'var(--font-sans)' }}>
              <Mail size={13} style={{ color: '#E3B95C' }} />
              info@rdcollege.in
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
