import { useState } from 'react';
import { ArrowRight, Phone, Mail, MapPin, Clock, CheckCircle, MessageCircle } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import ScrollReveal from '../components/ScrollReveal';

const NAVY = '#030F26';
const GOLD = '#E3B95C';
const GOLD_D = '#C59B27';
const WHITE = '#FFFFFF';
const MUTED = '#64748B';
const PARCHMENT = '#F5F0E8';

const CHANNELS = [
  {
    icon: Phone,
    label: 'Phone / WhatsApp',
    value: '+91 7373 747 474',
    sub: 'Mon–Sat, 9 AM – 5 PM',
    href: 'tel:+917373747474',
    color: '#10B981',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'info@rdcollege.in',
    sub: 'Reply within 24 hours',
    href: 'mailto:info@rdcollege.in',
    color: '#2563EB',
  },
  {
    icon: MapPin,
    label: 'Campus Address',
    value: 'Chinniyampalayam, Karur Main Road',
    sub: 'Erode – 638 151, Tamil Nadu',
    href: 'https://maps.google.com',
    color: '#E3B95C',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp Chat',
    value: 'Chat Instantly',
    sub: 'Quickest response channel',
    href: 'https://wa.me/917373747474',
    color: '#8B5CF6',
  },
];

const OFFICE_HOURS = [
  { day: 'Monday – Friday', time: '9:00 AM – 5:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 2:00 PM' },
  { day: 'Sunday', time: 'Closed' },
];

const DEPARTMENTS_CONTACT = [
  { name: 'Admissions Office', phone: '+91 7373 747 474', email: 'admissions@rdcollege.in' },
  { name: 'Academic / Principal Office', phone: '+91 7373 747 475', email: 'principal@rdcollege.in' },
  { name: 'Placement Cell', phone: '+91 7373 747 476', email: 'placements@rdcollege.in' },
  { name: 'Exam Cell / Results', phone: '+91 7373 747 477', email: 'examcell@rdcollege.in' },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <>
      <SEOMeta
        title="Contact Us — RD National College of Arts and Science, Erode"
        description="Contact RD National College, Erode. Phone: +91 7373 747 474. Email: info@rdcollege.in. Located at Chinniyampalayam, Karur Main Road, Erode 638 151, Tamil Nadu."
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
            <span className="section-eyebrow">Get In Touch</span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(34px, 4vw, 56px)', color: WHITE, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 20 }}>
              We're Here to Help
            </h1>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 17, color: '#94A3B8', lineHeight: 1.7, maxWidth: 520, margin: '0 auto 48px' }}>
              Reach out to our admissions team, academic office, or placement cell. We respond to all enquiries within 24 hours.
            </p>
            {/* Channel quick buttons */}
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:+917373747474" className="btn-premium-primary" style={{ fontSize: 14, padding: '12px 28px' }}>
                <Phone size={15} /> Call Us
              </a>
              <a href="https://wa.me/917373747474" target="_blank" rel="noopener noreferrer" className="btn-premium-white" style={{ fontSize: 14, padding: '12px 26px' }}>
                💬 WhatsApp
              </a>
              <a href="mailto:info@rdcollege.in" className="btn-premium-secondary" style={{ fontSize: 14, padding: '12px 26px' }}>
                <Mail size={15} /> Email
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── CHANNEL CARDS ── */}
      <section style={{ background: WHITE, padding: '80px 0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {CHANNELS.map((c, i) => {
              const Icon = c.icon;
              return (
                <ScrollReveal key={c.label} delay={i * 0.06}>
                  <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="contact-channel-card">
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: `${c.color}12`, border: `2px solid ${c.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={22} style={{ color: c.color }} />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, color: MUTED, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>{c.label}</div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15.5, color: NAVY, marginBottom: 4 }}>{c.value}</div>
                      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: MUTED }}>{c.sub}</div>
                    </div>
                  </a>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── MAIN SECTION: Map + Form ── */}
      <section style={{ background: PARCHMENT, padding: '100px 0', borderBottom: '1px solid #E8E0D0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 64, alignItems: 'start' }}>

            {/* LEFT: Address details + Hours + Department Contacts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <ScrollReveal>
                <span className="section-eyebrow-dark">Find Us</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 32, color: NAVY, letterSpacing: '-0.015em', marginBottom: 20 }}>Campus Information</h2>

                {/* Map embed */}
                <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid #E2E8F0', marginBottom: 24 }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.3040085688764!2d77.65!3d11.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDIyJzQ4LjAiTiA3N8KwMzknMDAuMCJF!5e0!3m2!1sen!2sin!4v1621000000000!5m2!1sen!2sin"
                    width="100%"
                    height="220"
                    style={{ border: 0, display: 'block' }}
                    allowFullScreen=""
                    loading="lazy"
                    title="RD National College Location"
                  />
                </div>

                {/* Address */}
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '18px 20px', background: WHITE, borderRadius: 12, border: '1px solid #E2E8F0', marginBottom: 16 }}>
                  <MapPin size={18} style={{ color: GOLD_D, flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14.5, color: NAVY, marginBottom: 4 }}>Campus Address</div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: MUTED, lineHeight: 1.6 }}>
                      Chinniyampalayam, Karur Main Road,<br />
                      Erode – 638 151, Tamil Nadu, India
                    </div>
                  </div>
                </div>

                {/* Office Hours */}
                <div style={{ padding: '18px 20px', background: WHITE, borderRadius: 12, border: '1px solid #E2E8F0', marginBottom: 16 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
                    <Clock size={16} style={{ color: GOLD_D }} />
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14.5, color: NAVY }}>Office Hours</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {OFFICE_HOURS.map(h => (
                      <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: MUTED, fontFamily: 'var(--font-sans)' }}>
                        <span style={{ fontWeight: 500, color: '#334155' }}>{h.day}</span>
                        <span>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Department Contacts */}
                <div style={{ padding: '18px 20px', background: WHITE, borderRadius: 12, border: '1px solid #E2E8F0' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14.5, color: NAVY, marginBottom: 14 }}>Department Contacts</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {DEPARTMENTS_CONTACT.map(dept => (
                      <div key={dept.name} style={{ paddingBottom: 12, borderBottom: '1px solid #F1F5F9' }}>
                        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: 13.5, color: NAVY, marginBottom: 4 }}>{dept.name}</div>
                        <div style={{ display: 'flex', gap: 16 }}>
                          <a href={`tel:${dept.phone.replace(/\s/g, '')}`} style={{ fontSize: 12.5, color: MUTED, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Phone size={11} style={{ color: GOLD_D }} /> {dept.phone}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* RIGHT: Contact Form */}
            <ScrollReveal delay={0.08}>
              <div style={{ background: WHITE, borderRadius: 20, padding: '40px', boxShadow: '0 20px 40px rgba(3,15,38,0.08)', border: '1px solid #E2E8F0' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 26, color: NAVY, marginBottom: 8 }}>Send Us a Message</div>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: MUTED, marginBottom: 32 }}>We'll get back to you within one business day.</p>

                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '40px 0' }}>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <CheckCircle size={30} style={{ color: '#10B981' }} />
                    </div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 20, color: NAVY, marginBottom: 8 }}>Message Sent!</div>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: MUTED }}>We'll respond within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                      <div>
                        <label style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 8 }}>Full Name *</label>
                        <input className="form-input-premium" type="text" placeholder="Your name" value={formData.name} onChange={e => setFormData(d => ({ ...d, name: e.target.value }))} required />
                      </div>
                      <div>
                        <label style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 8 }}>Phone *</label>
                        <input className="form-input-premium" type="tel" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={e => setFormData(d => ({ ...d, phone: e.target.value }))} required />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 8 }}>Email *</label>
                      <input className="form-input-premium" type="email" placeholder="your@email.com" value={formData.email} onChange={e => setFormData(d => ({ ...d, email: e.target.value }))} required />
                    </div>
                    <div>
                      <label style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 8 }}>Subject *</label>
                      <select className="form-input-premium" value={formData.subject} onChange={e => setFormData(d => ({ ...d, subject: e.target.value }))} required style={{ cursor: 'pointer' }}>
                        <option value="">Select a subject...</option>
                        <option>Admissions Enquiry</option>
                        <option>Fee & Scholarship Information</option>
                        <option>Placement & Career Information</option>
                        <option>Academic / Faculty Queries</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 8 }}>Message *</label>
                      <textarea className="form-input-premium" rows={5} placeholder="Tell us how we can help..." value={formData.message} onChange={e => setFormData(d => ({ ...d, message: e.target.value }))} required style={{ resize: 'vertical' }} />
                    </div>
                    <button type="submit" className="btn-premium-primary" style={{ width: '100%', padding: '15px', fontSize: 15.5, justifyContent: 'center' }}>
                      Send Message <ArrowRight size={16} />
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
