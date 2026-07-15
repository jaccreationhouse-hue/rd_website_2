import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, FileText, User, ClipboardList, GraduationCap, CreditCard, Award, Phone, Mail, ChevronDown, ChevronUp } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import ScrollReveal from '../components/ScrollReveal';

const NAVY = '#030F26';
const GOLD = '#E3B95C';
const GOLD_D = '#C59B27';
const WHITE = '#FFFFFF';
const MUTED = '#64748B';
const PARCHMENT = '#F5F0E8';

const PROCESS_STEPS = [
  { num: '01', icon: FileText, title: 'Submit Application', desc: 'Fill out the online application form with your personal details, academic history, and program choice.' },
  { num: '02', icon: ClipboardList, title: 'Document Verification', desc: 'Upload required documents: 10th, 12th marksheets, transfer certificate, community certificate, and ID proof.' },
  { num: '03', icon: User, title: 'Counselling Session', desc: 'Attend an in-person or virtual counselling session to discuss your program selection and career goals.' },
  { num: '04', icon: CreditCard, title: 'Fee Payment & Enrollment', desc: 'Pay the admission fees online or at the bank counter. Collect your enrollment number and class schedule.' },
];

const FEE_PROGRAMS = [
  {
    dept: 'Computer Science & IT',
    color: '#2563EB',
    programs: [
      { name: 'BCA', tuition: '₹18,000', hostel: '₹45,000', total: '₹63,000', duration: '3 Years' },
      { name: 'B.Sc Computer Science', tuition: '₹16,000', hostel: '₹45,000', total: '₹61,000', duration: '3 Years' },
      { name: 'B.Sc AI & Data Science', tuition: '₹18,000', hostel: '₹45,000', total: '₹63,000', duration: '3 Years' },
      { name: 'B.Sc Cyber Security', tuition: '₹18,000', hostel: '₹45,000', total: '₹63,000', duration: '3 Years' },
    ],
  },
  {
    dept: 'Visual Communication',
    color: '#EF4444',
    programs: [
      { name: 'B.Sc Visual Communication', tuition: '₹18,000', hostel: '₹45,000', total: '₹63,000', duration: '3 Years' },
    ],
  },
  {
    dept: 'Commerce & Management',
    color: '#10B981',
    programs: [
      { name: 'BBA', tuition: '₹14,000', hostel: '₹45,000', total: '₹59,000', duration: '3 Years' },
      { name: 'B.Com (Regular)', tuition: '₹12,000', hostel: '₹45,000', total: '₹57,000', duration: '3 Years' },
      { name: 'B.Com (CA)', tuition: '₹14,000', hostel: '₹45,000', total: '₹59,000', duration: '3 Years' },
      { name: 'B.Com (Professional)', tuition: '₹14,000', hostel: '₹45,000', total: '₹59,000', duration: '3 Years' },
    ],
  },
  {
    dept: 'Costume Design & Fashion',
    color: '#8B5CF6',
    programs: [
      { name: 'B.Sc Costume Design & Fashion', tuition: '₹16,000', hostel: '₹45,000', total: '₹61,000', duration: '3 Years' },
    ],
  },
];

const SCHOLARSHIPS = [
  { title: 'Tamil Nadu Government Scholarship', eligibility: 'Tamil Nadu students with family income < ₹2.5 LPA', coverage: 'Tuition waiver for SC/ST/OBC students' },
  { title: 'Post-Matric Scholarship', eligibility: 'Students from SC/ST communities', coverage: 'Full tuition + maintenance allowance' },
  { title: 'Merit-Based Excellence Award', eligibility: '+2 aggregate above 80% from any board', coverage: 'Up to 50% tuition fee reduction' },
  { title: 'Sports & Cultural Scholarship', eligibility: 'State or national-level achievers', coverage: 'Up to ₹10,000 per semester waiver' },
];

const ELIGIBILITY = [
  'Passed 10+2 / Higher Secondary from any recognized board',
  'Minimum 45% aggregate marks (40% for reserved category)',
  'Age between 17 to 25 years at the time of admission',
  'Tamil Nadu Nativity Certificate (for government scholarship)',
];

const DATES = [
  { event: 'Online Applications Open', date: 'July 1, 2026', status: 'open' },
  { event: 'Application Deadline', date: 'July 25, 2026', status: 'upcoming' },
  { event: 'Counselling Sessions', date: 'July 15–30, 2026', status: 'upcoming' },
  { event: 'Classes Commence', date: 'August 3, 2026', status: 'upcoming' },
];

function FeeTable({ dept }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: '1px solid #E2E8F0', borderRadius: 14, overflow: 'hidden', marginBottom: 16 }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', background: WHITE, border: 'none', cursor: 'pointer',
          padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderLeft: `4px solid ${dept.color}`,
        }}
      >
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 16, color: NAVY }}>{dept.dept}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, color: MUTED }}>{dept.programs.length} program{dept.programs.length > 1 ? 's' : ''}</span>
          {open ? <ChevronUp size={16} style={{ color: MUTED }} /> : <ChevronDown size={16} style={{ color: MUTED }} />}
        </div>
      </button>
      {open && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
                {['Program', 'Duration', 'Tuition / Year', 'Hostel / Year', 'Approx Total'].map(h => (
                  <th key={h} style={{ padding: '12px 20px', textAlign: 'left', fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700, color: MUTED, letterSpacing: '0.06em', textTransform: 'uppercase', borderBottom: '1px solid #E2E8F0' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dept.programs.map((p, i) => (
                <tr key={p.name} style={{ background: i % 2 === 0 ? WHITE : '#FAFBFC', borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '13px 20px', fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 600, color: NAVY }}>{p.name}</td>
                  <td style={{ padding: '13px 20px', fontSize: 13.5, color: MUTED, fontFamily: 'var(--font-sans)' }}>{p.duration}</td>
                  <td style={{ padding: '13px 20px', fontSize: 13.5, color: '#334155', fontFamily: 'var(--font-sans)', fontWeight: 600 }}>{p.tuition}</td>
                  <td style={{ padding: '13px 20px', fontSize: 13.5, color: '#334155', fontFamily: 'var(--font-sans)' }}>{p.hostel}</td>
                  <td style={{ padding: '13px 20px' }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 800, color: GOLD_D, background: 'rgba(197,155,39,0.1)', padding: '3px 10px', borderRadius: 5 }}>{p.total}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function Admissions() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', program: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', phone: '', program: '', message: '' });
  };

  return (
    <>
      <SEOMeta
        title="Admissions 2026–27 — RD National College of Arts and Science"
        description="Apply to RD National College, Erode for 2026–27. BCA, B.Sc CS, AI & Data Science, Cyber Security, Visual Communication, BBA & B.Com programs. NAAC Accredited."
      />

      {/* ── HERO ── */}
      <section style={{
        background: `linear-gradient(145deg, ${NAVY} 0%, #0B1E43 55%, ${NAVY} 100%)`,
        paddingTop: 148, paddingBottom: 80,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '10%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,185,92,0.1) 0%, transparent 65%)' }} className="ambient-glow" />
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#E3B95C 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            {/* Left */}
            <div>
              <ScrollReveal>
                <span className="section-eyebrow">Admissions 2026–27</span>
                <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(34px, 4vw, 56px)', color: WHITE, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 24 }}>
                  Your Journey<br />Begins Here
                </h1>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, color: '#94A3B8', lineHeight: 1.8, marginBottom: 36 }}>
                  Applications are now open for undergraduate programs in Computer Science, Commerce, Visual Communication, and Fashion Design at RD National College.
                </p>

                {/* Key dates */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 36 }}>
                  {DATES.map(d => (
                    <div key={d.event} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div style={{
                        width: 10, height: 10, borderRadius: '50%', flexShrink: 0,
                        background: d.status === 'open' ? '#10B981' : 'rgba(255,255,255,0.2)',
                        boxShadow: d.status === 'open' ? '0 0 10px #10B981' : 'none',
                      }} />
                      <span style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: d.status === 'open' ? '#E2E8F0' : '#64748B' }}>
                        <strong style={{ color: d.status === 'open' ? WHITE : '#94A3B8' }}>{d.event}</strong> — {d.date}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                  <a href="#enquiry-form" className="btn-premium-primary">Apply Now <ArrowRight size={15} /></a>
                  <a href="https://wa.me/917373747474" target="_blank" rel="noopener noreferrer" className="btn-premium-secondary">💬 WhatsApp Us</a>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Visual steps tracker */}
            <ScrollReveal delay={0.1}>
              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '32px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700, color: GOLD, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 28 }}>
                  Admission Process — 4 Simple Steps
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {PROCESS_STEPS.map((step, i) => {
                    const Icon = step.icon;
                    return (
                      <div key={step.num} style={{ display: 'flex', gap: 16, position: 'relative' }}>
                        {/* Connector line */}
                        {i < PROCESS_STEPS.length - 1 && (
                          <div style={{ position: 'absolute', left: 19, top: 44, bottom: -4, width: 2, background: 'rgba(227,185,92,0.2)' }} />
                        )}
                        <div style={{
                          width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                          background: i === 0 ? 'linear-gradient(135deg, #E3B95C, #C59B27)' : 'rgba(255,255,255,0.06)',
                          border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.1)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          position: 'relative', zIndex: 1,
                        }}>
                          <Icon size={18} style={{ color: i === 0 ? NAVY : '#64748B' }} />
                        </div>
                        <div style={{ paddingBottom: 20 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 700, color: GOLD, letterSpacing: '0.08em' }}>STEP {step.num}</span>
                          </div>
                          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15, color: WHITE, marginBottom: 4 }}>{step.title}</div>
                          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: '#64748B', lineHeight: 1.5 }}>{step.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── ELIGIBILITY ── */}
      <section style={{ background: WHITE, padding: '100px 0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            <ScrollReveal>
              <span className="section-eyebrow-dark">Eligibility</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(26px, 2.5vw, 38px)', color: NAVY, letterSpacing: '-0.02em', marginBottom: 28 }}>
                Who Can Apply?
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {ELIGIBILITY.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <CheckCircle size={18} style={{ color: GOLD_D, flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: '#334155', lineHeight: 1.6 }}>{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Scholarships */}
            <ScrollReveal delay={0.08}>
              <span className="section-eyebrow-dark">Scholarships</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(24px, 2vw, 34px)', color: NAVY, letterSpacing: '-0.02em', marginBottom: 24 }}>
                Financial Assistance
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {SCHOLARSHIPS.map((s) => (
                  <div key={s.title} style={{ borderRadius: 10, border: '1px solid #E2E8F0', padding: '16px 20px', background: '#FAFBFC' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                      <Award size={15} style={{ color: GOLD_D, flexShrink: 0 }} />
                      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 14.5, color: NAVY }}>{s.title}</span>
                    </div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: MUTED, marginBottom: 4 }}>{s.eligibility}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#10B981', fontWeight: 700, letterSpacing: '0.04em' }}>↳ {s.coverage}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── FEE STRUCTURE ── */}
      <section style={{ background: PARCHMENT, padding: '100px 0', borderBottom: '1px solid #E8E0D0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 52 }}>
              <span className="section-eyebrow-dark">Fee Structure</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 'clamp(26px, 2.8vw, 40px)', color: NAVY, letterSpacing: '-0.02em', marginBottom: 14 }}>
                Transparent Fee Structure
              </h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: MUTED, maxWidth: 520, margin: '0 auto' }}>
                Fees listed are per academic year. Government scholarships and merit-based waivers are available for eligible students.
              </p>
            </div>
          </ScrollReveal>

          {FEE_PROGRAMS.map((dept, i) => (
            <ScrollReveal key={dept.dept} delay={i * 0.04}>
              <FeeTable dept={dept} />
            </ScrollReveal>
          ))}

          <div style={{ marginTop: 24, padding: '16px 20px', background: 'rgba(37,99,235,0.06)', borderRadius: 10, border: '1px solid rgba(37,99,235,0.12)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <span style={{ fontSize: 15, color: '#2563EB', flexShrink: 0 }}>ℹ</span>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: '#334155', lineHeight: 1.6 }}>
              Fees are indicative. Final fees will be confirmed at the time of counselling. Government scholarship deductions are processed after submission of required documents. Contact the admissions office for updated fee details.
            </p>
          </div>
        </div>
      </section>

      {/* ── ENQUIRY FORM ── */}
      <section id="enquiry-form" style={{ background: NAVY, padding: '100px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#E3B95C 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div style={{ position: 'absolute', top: '20%', right: '-8%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,185,92,0.07) 0%, transparent 65%)' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 80, alignItems: 'start' }}>
            {/* Left info */}
            <div>
              <ScrollReveal>
                <span className="section-eyebrow">Get in Touch</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 38, color: WHITE, letterSpacing: '-0.02em', marginBottom: 20, lineHeight: 1.2 }}>
                  Start Your<br />Application Today
                </h2>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: '#94A3B8', lineHeight: 1.7, marginBottom: 36 }}>
                  Fill in the form and our counselling team will contact you within 24 hours to guide you through the next steps.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    { icon: Phone, label: 'Admissions Hotline', value: '+91 7373 747 474', href: 'tel:+917373747474' },
                    { icon: Mail, label: 'Admissions Email', value: 'admissions@rdcollege.in', href: 'mailto:admissions@rdcollege.in' },
                  ].map(contact => {
                    const Icon = contact.icon;
                    return (
                      <a key={contact.label} href={contact.href} style={{ display: 'flex', gap: 14, alignItems: 'center', textDecoration: 'none' }}>
                        <div style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(227,185,92,0.1)', border: '1px solid rgba(227,185,92,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Icon size={18} style={{ color: GOLD }} />
                        </div>
                        <div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#64748B', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 3 }}>{contact.label}</div>
                          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 15, fontWeight: 600, color: '#E2E8F0' }}>{contact.value}</div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </ScrollReveal>
            </div>

            {/* Right form */}
            <ScrollReveal delay={0.08}>
              <div style={{ background: WHITE, borderRadius: 20, padding: '40px', boxShadow: '0 30px 60px rgba(0,0,0,0.25)' }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 22, color: NAVY, marginBottom: 28 }}>
                  Admissions Enquiry
                </div>

                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '40px 0' }}>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <CheckCircle size={30} style={{ color: '#10B981' }} />
                    </div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 20, color: NAVY, marginBottom: 8 }}>Enquiry Submitted!</div>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: MUTED }}>Our team will contact you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                      <div>
                        <label style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 8 }}>Full Name *</label>
                        <input
                          className="form-input-premium"
                          type="text"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={e => setFormData(d => ({ ...d, name: e.target.value }))}
                          required
                        />
                      </div>
                      <div>
                        <label style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 8 }}>Phone Number *</label>
                        <input
                          className="form-input-premium"
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          value={formData.phone}
                          onChange={e => setFormData(d => ({ ...d, phone: e.target.value }))}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 8 }}>Email Address *</label>
                      <input
                        className="form-input-premium"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={e => setFormData(d => ({ ...d, email: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 8 }}>Program of Interest *</label>
                      <select
                        className="form-input-premium"
                        value={formData.program}
                        onChange={e => setFormData(d => ({ ...d, program: e.target.value }))}
                        required
                        style={{ cursor: 'pointer' }}
                      >
                        <option value="">Select a program...</option>
                        <optgroup label="Computer Science & IT">
                          <option>BCA — Computer Applications</option>
                          <option>B.Sc Computer Science</option>
                          <option>B.Sc AI & Data Science</option>
                          <option>B.Sc Cyber Security</option>
                        </optgroup>
                        <optgroup label="Visual Communication">
                          <option>B.Sc Visual Communication</option>
                        </optgroup>
                        <optgroup label="Commerce & Management">
                          <option>BBA — Business Administration</option>
                          <option>B.Com (Regular)</option>
                          <option>B.Com (Computer Applications)</option>
                          <option>B.Com (Professional Accounting)</option>
                        </optgroup>
                        <optgroup label="Fashion">
                          <option>B.Sc Costume Design & Fashion</option>
                        </optgroup>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontFamily: 'var(--font-heading)', fontSize: 13, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 8 }}>Message (Optional)</label>
                      <textarea
                        className="form-input-premium"
                        rows={3}
                        placeholder="Any specific questions or requirements..."
                        value={formData.message}
                        onChange={e => setFormData(d => ({ ...d, message: e.target.value }))}
                        style={{ resize: 'vertical', minHeight: 80 }}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-premium-primary"
                      style={{ width: '100%', padding: '15px', fontSize: 15.5, justifyContent: 'center' }}
                    >
                      Submit Enquiry <ArrowRight size={16} />
                    </button>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: MUTED, textAlign: 'center' }}>
                      We respect your privacy. No spam, ever.
                    </p>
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
