import { useParams, Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import {
  Clock, Users, Award, BookOpen, CheckCircle, ArrowRight,
  Phone, Mail, Download, ShieldCheck, Cpu, Code, Camera,
  Briefcase, Database, LayoutGrid, Sparkles
} from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import ScrollReveal from '../components/ScrollReveal';

const NAVY = '#030F26';
const GOLD = '#E3B95C';
const GOLD_D = '#C59B27';
const WHITE = '#FFFFFF';
const MUTED = '#64748B';
const PARCHMENT = '#F5F0E8';

/* ─── Courses Database ─── */
const COURSE_DATA = {
  'bca': {
    name: 'Bachelor of Computer Applications',
    short: 'BCA',
    dept: 'Computer Applications',
    duration: '3 Years',
    intake: '60 Seats',
    affiliation: 'Periyar University, Salem',
    eligibility: 'Passed 10+2 / HSC with Mathematics / Computer Science / Business Maths / Statistics or equivalent.',
    tagline: 'Become a full-stack developer with Apple Developer Academy integration.',
    overview: 'The BCA program at RD National College is designed to bridge the gap between academic theory and software industry demands. Our unique curriculum integrates full-stack web and mobile application development, cloud computing, and databases. Students spend 40% of their time in collaborative coding spaces, building real-world software products.',
    curriculum: {
      sem1: ['English Communication I', 'Mathematical Foundations', 'Programming in C & C++', 'C Programming Lab', 'Digital Electronics'],
      sem2: ['English Communication II', 'Data Structures & Algorithms', 'Web Technology Fundamentals', 'Data Structures Lab', 'Environmental Science'],
      sem3: ['Java Programming', 'Database Management Systems (RDBMS)', 'Operating Systems', 'Java & DBMS Lab', 'Aptitude & Logical Reasoning I'],
      sem4: ['Python Programming', 'Software Engineering & Agile', 'Computer Networks', 'Python & SE Lab', 'Soft Skills & Interview Prep'],
      sem5: ['Full-Stack JS (Node/React)', 'Mobile App Dev (Swift/iOS)', 'Cloud Computing (AWS/Azure)', 'Full-Stack & iOS Mobile Lab', 'Mini Project'],
      sem6: ['Information Security', 'Machine Learning Basics', 'Professional Ethics', 'Major Capstone Project & Internship'],
    },
    labs: [
      { name: 'Apple Developer Academy Suite', desc: 'Equipped with iMacs and Apple Developer tools for iOS/macOS swift app development.' },
      { name: 'Stark Industries Collaboration Lab', desc: 'High-speed fiber connectivity, Docker/Kubernetes sandbox, and server stacks for full-stack deployment.' }
    ],
    careers: ['Full-Stack Web Developer', 'iOS / Android App Developer', 'Database Administrator', 'QA Automation Engineer', 'Systems Analyst'],
    placementStats: { rate: '96%', topCompany: 'Zoho Corporation', highestPkg: '₹6.5 LPA' }
  },
  'bsc-cs': {
    name: 'B.Sc Computer Science',
    short: 'B.Sc CS',
    dept: 'Computer Science & IT',
    duration: '3 Years',
    intake: '60 Seats',
    affiliation: 'Periyar University, Salem',
    eligibility: 'Passed 10+2 / HSC with Computer Science or Mathematics.',
    tagline: 'Master the core algorithms, systems, and structures of modern computing.',
    overview: 'The B.Sc Computer Science program focuses on the core mathematical and algorithmic foundations of computing. Students study operating systems, compiler design, networks, and advanced data structures. This course prepares students for software research, systems programming, and high-performance computing careers.',
    curriculum: {
      sem1: ['Language I', 'Algebra & Calculus', 'Problem Solving using C', 'C Programming Lab', 'Office Automation'],
      sem2: ['Language II', 'Discrete Mathematics', 'Data Structures', 'Data Structures Lab', 'Value Education'],
      sem3: ['Object Oriented Programming C++', 'Computer System Architecture', 'Web Programming', 'C++ & Web Lab', 'Aptitude Training'],
      sem4: ['Relational Database Systems', 'Software Engineering', 'Operating Systems', 'RDBMS Lab', 'Life Skills & Ethics'],
      sem5: ['Web Application Dev (PHP/MySQL)', 'Computer Networks', 'Software Testing', 'Web Dev Lab', 'Mini Project'],
      sem6: ['Network Security', 'Cloud Computing', 'Artificial Intelligence', 'Project Work & Viva-Voce'],
    },
    labs: [
      { name: 'Systems Programming Lab', desc: 'Linux-based environment for hardware-level programming, compiler design, and shell scripting.' },
      { name: 'Microsoft Azure Sandbox Lab', desc: 'Fully cloud-connected lab for deploying virtual machine structures and computing systems.' }
    ],
    careers: ['Systems Programmer', 'Software Engineer', 'Network Administrator', 'Software Tester', 'Research Assistant'],
    placementStats: { rate: '94%', topCompany: 'Infosys Limited', highestPkg: '₹5.5 LPA' }
  },
  'bsc-ai-ds': {
    name: 'B.Sc Artificial Intelligence & Data Science',
    short: 'B.Sc AI & DS',
    dept: 'Computer Science & IT',
    duration: '3 Years',
    intake: '60 Seats',
    affiliation: 'Periyar University, Salem',
    eligibility: 'Passed 10+2 / HSC with Mathematics / Physics / Computer Science.',
    tagline: 'Harness the power of machine learning, deep learning, and big data.',
    overview: 'The B.Sc AI & Data Science program is a cutting-edge course designed to prepare students for the future of automation. Co-designed with leading industry AI researchers, the syllabus covers probability, statistical modeling, machine learning, computer vision, natural language processing, and big data technologies.',
    curriculum: {
      sem1: ['English I', 'Probability & Statistics', 'Python Foundations', 'Python Lab', 'Environmental Studies'],
      sem2: ['English II', 'Linear Algebra', 'Data Structures in Python', 'Data Structures Lab', 'Value Education'],
      sem3: ['R Programming for Data Science', 'Introduction to AI', 'Relational Databases', 'R & DBMS Lab', 'Aptitude Training'],
      sem4: ['Machine Learning Algorithms', 'Big Data Engineering', 'Optimization Techniques', 'ML Lab with Scikit-Learn', 'Soft Skills'],
      sem5: ['Deep Learning & Neural Networks', 'Natural Language Processing', 'Data Visualization (Tableau/BI)', 'TensorFlow & Keras Lab', 'AI Project'],
      sem6: ['Computer Vision', 'AI Ethics & Governance', 'Business Intelligence', 'Capstone ML/AI Project'],
    },
    labs: [
      { name: 'GPU-Accelerated AI Lab', desc: 'High-performance workstations with NVIDIA GPUs for training deep learning models.' },
      { name: 'Big Data & Cloud Lab', desc: 'Hadoop, Spark, and AWS workspace for processing large-scale datasets.' }
    ],
    careers: ['Junior Data Scientist', 'Machine Learning Engineer', 'Data Analyst', 'AI Solution Developer', 'BI Consultant'],
    placementStats: { rate: '95%', topCompany: 'Cognizant Technology Solutions', highestPkg: '₹6.2 LPA' }
  },
  'bsc-cyber-security': {
    name: 'B.Sc Cyber Security',
    short: 'B.Sc CyberSec',
    dept: 'Computer Science & IT',
    duration: '3 Years',
    intake: '30 Seats',
    affiliation: 'Periyar University, Salem',
    eligibility: 'Passed 10+2 / HSC with Computer Science or Mathematics.',
    tagline: 'Defend digital assets, master ethical hacking, and investigate cyber crime.',
    overview: 'The B.Sc Cyber Security program provides hands-on expertise in red-teaming (offensive security) and blue-teaming (defensive security). Students study cryptography, ethical hacking, digital forensics, and secure software development. Graduates are prepared for security operations center (SOC) roles.',
    curriculum: {
      sem1: ['English I', 'Discrete Mathematics', 'Introduction to Cybersecurity', 'Cyber Security Basics Lab', 'HSC I'],
      sem2: ['English II', 'Number Theory & Cryptography', 'Operating Systems & Security', 'OS Security Lab', 'Value Education'],
      sem3: ['Computer Networks & Protocols', 'Ethical Hacking Foundations', 'Linux Systems Administration', 'Ethical Hacking Lab', 'Aptitude I'],
      sem4: ['Network Defense & Countermeasures', 'Digital Forensics', 'Database Security', 'Forensics Lab', 'Soft Skills'],
      sem5: ['Web Application Pentesting', 'Incident Response & Threat Hunting', 'Security Audits & Compliance', 'Vulnerability Assessment Lab', 'Mini Project'],
      sem6: ['Cloud Security', 'Malware Analysis', 'Cyber Laws & Cyber Crimes', 'Capstone Penetration Testing Project'],
    },
    labs: [
      { name: 'Red-Team Penetration Lab', desc: 'Isolated sandbox networks with vulnerable machine images for penetration testing practice.' },
      { name: 'Digital Forensics Suite', desc: 'Hardware and software tools for disk imaging, packet analysis, and memory forensics.' }
    ],
    careers: ['SOC Analyst', 'Ethical Hacker / Penetration Tester', 'Cyber Forensic Investigator', 'Information Security Officer', 'Network Security Engineer'],
    placementStats: { rate: '92%', topCompany: 'Deloitte India', highestPkg: '₹6.0 LPA' }
  },
  'bsc-viscom': {
    name: 'B.Sc Visual Communication',
    short: 'B.Sc VisCom',
    dept: 'Visual Communication',
    duration: '3 Years',
    intake: '60 Seats',
    affiliation: 'Periyar University, Salem',
    eligibility: 'Passed 10+2 / HSC in any stream.',
    tagline: 'Tell compelling visual stories through cinema, design, and media.',
    overview: 'The B.Sc Visual Communication program nurtures visual creativity, media production skills, and graphic design excellence. From film production to digital advertising, the course is highly practical, featuring access to professional shoot floors, editing suites, and cinema equipment.',
    curriculum: {
      sem1: ['Introduction to Communication', 'Drawing & Visual Art', 'Basic Photography', 'Drawing Lab', 'Environmental Studies'],
      sem2: ['History of Media & Art', 'Graphic Design Foundations', 'Advanced Photography', 'Graphic Design Lab (Photoshop/Illustrator)', 'Value Education'],
      sem3: ['Audiography & Sound Engineering', 'Writing for Media (Scripts)', 'Videography & Lighting', 'Photography & Lighting Lab', 'Aptitude I'],
      sem4: ['Television Production', 'Digital Video Editing', 'Public Relations & Advertising', 'Video Editing Lab (Premiere/FCP)', 'Soft Skills'],
      sem5: ['3D Animation & VFX', 'Media Culture & Society', 'Web Designing for Media', 'VFX & Animation Lab', 'Short Film Project'],
      sem6: ['Media Laws & Ethics', 'Media Organization Management', 'Portfolio Preparation', 'Media Internship & Graduation Exhibition'],
    },
    labs: [
      { name: 'Professional Photography Shoot Floor', desc: 'Cinema lights, softboxes, chroma-key backdrops, and DSLR/mirrorless camera units.' },
      { name: 'Post-Production & VFX Suite', desc: 'Color-graded monitors, sound mixing panels, and heavy-duty rendering workstations.' }
    ],
    careers: ['Art Director', 'Cinematographer / Videographer', 'Graphic / UI Designer', 'Video Editor', 'Public Relations Officer'],
    placementStats: { rate: '90%', topCompany: 'Sun TV Network', highestPkg: '₹5.0 LPA' }
  },
  'bba': {
    name: 'Bachelor of Business Administration',
    short: 'BBA',
    dept: 'Commerce & Management',
    duration: '3 Years',
    intake: '60 Seats',
    affiliation: 'Periyar University, Salem',
    eligibility: 'Passed 10+2 / HSC in any stream.',
    tagline: 'Build leadership qualities, business acumen, and entrepreneurial skills.',
    overview: 'The BBA program prepares future business leaders and entrepreneurs. The course is deeply integrated with case-study based learning, mock stock markets, business simulation games, and regular interactive lectures from industrial founders and management professionals.',
    curriculum: {
      sem1: ['Language I', 'Principles of Management', 'Business Mathematics', 'Management Practice Lab', 'EVS'],
      sem2: ['Language II', 'Organizational Behaviour', 'Business Statistics', 'Group Dynamics Lab', 'Value Education'],
      sem3: ['Financial Accounting', 'Marketing Management', 'Managerial Economics', 'Marketing Simulation Lab', 'Aptitude I'],
      sem4: ['Management Accounting', 'Human Resource Management', 'Business Law', 'Soft Skills & Business Etiquette', 'Field Visit'],
      sem5: ['Financial Management', 'Production & Operations Management', 'Entrepreneurship Development', 'Research Methodology', 'Summer Internship'],
      sem6: ['Strategic Management', 'International Business', 'Retail & Service Management', 'Comprehensive Business Plan Project'],
    },
    labs: [
      { name: 'Business Simulation & Mock Stock Lab', desc: 'Dual-monitor stations for real-time market data monitoring and management simulation tools.' }
    ],
    careers: ['Business Development Associate', 'HR Executive', 'Marketing Executive', 'Management Trainee', 'Entrepreneur'],
    placementStats: { rate: '94%', topCompany: 'HDFC Bank Limited', highestPkg: '₹5.0 LPA' }
  },
  'bcom': {
    name: 'Bachelor of Commerce',
    short: 'B.Com',
    dept: 'Commerce & Management',
    duration: '3 Years',
    intake: '60 Seats',
    affiliation: 'Periyar University, Salem',
    eligibility: 'Passed 10+2 / HSC with Commerce and Accountancy.',
    tagline: 'Acquire absolute mastery in corporate accounting, audits, and taxation.',
    overview: 'The flagship B.Com program offers a comprehensive study of corporate financial systems, commerce laws, taxation policies, and corporate audit practices. The curriculum is aligned with CA Intermediate standards to assist students aiming for professional finance certifications.',
    curriculum: {
      sem1: ['English I', 'Financial Accounting I', 'Business Communication', 'Office Accounting Lab', 'EVS'],
      sem2: ['English II', 'Financial Accounting II', 'Business Management & Admin', 'Business Law', 'Value Education'],
      sem3: ['Corporate Accounting I', 'Business Law & Compliances', 'Business Economics', 'Tally Prime Lab', 'Aptitude I'],
      sem4: ['Corporate Accounting II', 'Principles of Marketing', 'Banking Theory & Practice', 'Auditing Basics', 'Soft Skills'],
      sem5: ['Cost Accounting', 'Income Tax Law & Practice I', 'Management Accounting', 'Research Methodology', 'Practical Audit Internship'],
      sem6: ['Management Accounting II', 'Income Tax Law II (Corporate)', 'Indirect Taxes (GST)', 'Financial Markets & Services Project'],
    },
    labs: [
      { name: 'Corporate Accounting & Fintech Suite', desc: 'Equipped with Tally Prime, SAP ERP tools, and tax return filing simulation interfaces.' }
    ],
    careers: ['Chartered Accountant Analyst', 'Corporate Accountant', 'Internal Auditor', 'Tax Consultant', 'Financial Analyst'],
    placementStats: { rate: '93%', topCompany: 'TCS Finance Division', highestPkg: '₹4.8 LPA' }
  },
  'bcom-ca': {
    name: 'B.Com (Computer Applications)',
    short: 'B.Com CA',
    dept: 'Commerce & Management',
    duration: '3 Years',
    intake: '60 Seats',
    affiliation: 'Periyar University, Salem',
    eligibility: 'Passed 10+2 / HSC with Commerce / Accountancy / Computer Science.',
    tagline: 'The intersection of corporate finance knowledge and digital software tools.',
    overview: 'B.Com (Computer Applications) is a specialized hybrid program. It equips students with core accounting, business laws, and economics while training them to deploy technology tools like databases, SAP, web designing, and business analytical software in commercial operations.',
    curriculum: {
      sem1: ['Language I', 'Financial Accounting', 'Introduction to IT & MS Office', 'Office Automation Lab', 'EVS'],
      sem2: ['Language II', 'Business Management', 'C Programming for Business', 'C Programming Lab', 'Value Education'],
      sem3: ['Corporate Accounting', 'Database Management Systems', 'Marketing Management', 'DBMS & Accounting Lab', 'Aptitude I'],
      sem4: ['Cost Accounting', 'Web Technology for Commerce', 'Business Statistics', 'Web Designing Lab', 'Soft Skills'],
      sem5: ['Management Accounting', 'Income Tax Law & Practice', 'Object-Oriented Programming (Java)', 'Java & Tally Lab', 'ERP Training'],
      sem6: ['E-Commerce & Digital Marketing', 'Business Analytics', 'Computerized Accounting (SAP)', 'Comprehensive Project & E-Commerce Lab'],
    },
    labs: [
      { name: 'SAP & E-Commerce Lab', desc: 'Integrated software environments for database configurations, SAP ERP workflows, and web designs.' }
    ],
    careers: ['E-Commerce Manager', 'SAP ERP Consultant', 'Business Analyst', 'Fintech Specialist', 'Account Executive'],
    placementStats: { rate: '94%', topCompany: 'Wipro Limited (Fintech)', highestPkg: '₹5.2 LPA' }
  },
  'bcom-pa': {
    name: 'B.Com (Professional Accounting)',
    short: 'B.Com PA',
    dept: 'Commerce & Management',
    duration: '3 Years',
    intake: '60 Seats',
    affiliation: 'Periyar University, Salem',
    eligibility: 'Passed 10+2 / HSC with Commerce and Accountancy.',
    tagline: 'Elite accounting track built for institutional audits, compliance, and corporate governance.',
    overview: 'The B.Com Professional Accounting program is a premium commerce track designed for students aiming directly at corporate compliance, institutional internal auditing, and corporate finance planning. The syllabus aligns directly with CA/ICWA/CMA foundation exams.',
    curriculum: {
      sem1: ['English I', 'Financial Accounting I', 'Business Mathematics', 'Corporate Law Basics', 'EVS'],
      sem2: ['English II', 'Financial Accounting II', 'Business Economics', 'Commercial Law', 'Value Education'],
      sem3: ['Advanced Corporate Accounting I', 'Direct Taxation laws', 'Cost Accounting I', 'Direct Tax Filing Lab', 'Aptitude I'],
      sem4: ['Advanced Corporate Accounting II', 'Indirect Taxation & GST', 'Cost Accounting II', 'GST Filing & Tally Lab', 'Soft Skills'],
      sem5: ['Management Accounting & Auditing', 'Financial Management', 'Company Law & Governance', 'Auditing Drills Lab', 'Professional Ethics'],
      sem6: ['Corporate Governance', 'Strategic Management', 'International Financial Reporting Standards (IFRS)', 'Graduation Research Project'],
    },
    labs: [
      { name: 'Audit Simulation Suite', desc: 'Case file access databases, corporate filings interfaces, and mock compliance audits environments.' }
    ],
    careers: ['Statutory Auditor', 'Financial Planning Specialist', 'Corporate Secretary Assistant', 'Tax Compliance Officer', 'IFRS Advisor'],
    placementStats: { rate: '95%', topCompany: 'Deloitte India (Audits)', highestPkg: '₹5.8 LPA' }
  },
  'bsc-cdf': {
    name: 'B.Sc Costume Design & Fashion',
    short: 'B.Sc CDF',
    dept: 'Costume Design & Fashion',
    duration: '3 Years',
    intake: '30 Seats',
    affiliation: 'Periyar University, Salem',
    eligibility: 'Passed 10+2 / HSC in any stream.',
    tagline: 'Weave your design dreams into global couture, textiles, and fashion trends.',
    overview: 'The B.Sc Costume Design & Fashion program covers textile science, garment pattern drafting, fashion sketching, apparel merchandising, and retail management. The course ends with a large graduation runway show showcasing students designs.',
    curriculum: {
      sem1: ['English I', 'Introduction to Fashion Sketching', 'Textile Science Fundamentals', 'Sketching Lab', 'Environmental Science'],
      sem2: ['English II', 'Fiber Science & Yarn Manufacture', 'Sewing Technology', 'Sewing Lab', 'Value Education'],
      sem3: ['Pattern Making & Grading', 'Apparel Designing', 'Textile Wet Processing', 'Pattern Design Lab', 'Aptitude I'],
      sem4: ['Garment Construction', 'Fashion Illustration', 'Textile Printing & Dyeing', 'Garment Construction Lab', 'Soft Skills'],
      sem5: ['Apparel Merchandising', 'Historic Costumes of India', 'Computer-Aided Fashion Design (CAD)', 'Fashion CAD Lab', 'Summer Design Project'],
      sem6: ['Boutique Management & Retail', 'Portfolio Presentation', 'Visual Merchandising', 'Graduation Fashion Runway Show Project'],
    },
    labs: [
      { name: 'Apparel Construction & Stitching Lab', desc: 'Heavy-duty commercial sewing machines, pattern cutting tables, and mannequins.' },
      { name: 'Fashion CAD Lab', desc: 'Equipped with CorelDraw, Photoshop, and textile pattern grading software suites.' }
    ],
    careers: ['Fashion Designer', 'Boutique Stylist / Entrepreneur', 'Apparel Merchandiser', 'Textile Designer', 'Visual Merchandiser'],
    placementStats: { rate: '90%', topCompany: 'Aditya Birla Fashion & Retail', highestPkg: '₹4.5 LPA' }
  }
};

export default function CourseDetail() {
  const { slug } = useParams();
  const course = COURSE_DATA[slug];
  const [activeTab, setActiveTab] = useState('overview');
  const [enquiryForm, setEnquiryForm] = useState({ name: '', phone: '', email: '', query: '' });
  const [submitted, setSubmitted] = useState(false);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!course) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: PARCHMENT, paddingTop: 120 }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, color: NAVY, marginBottom: 12 }}>Course Not Found</h2>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, color: MUTED, marginBottom: 24 }}>The course link you requested does not exist or has been updated.</p>
        <Link to="/courses" className="btn-premium-primary">View All Programs</Link>
      </div>
    );
  }

  const handleEnquiry = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setEnquiryForm({ name: '', phone: '', email: '', query: '' });
  };

  return (
    <>
      <SEOMeta
        title={`${course.name} (${course.short}) — RD National College, Erode`}
        description={`${course.tagline} Admission details, eligibility, detailed syllabus curriculum, lab infrastructure and placement records for ${course.short} at RD College.`}
      />

      {/* ══════════════════════════════════════════════════════
          HERO SECTION (Royal Navy & Gold)
      ══════════════════════════════════════════════════════ */}
      <section style={{
        background: `linear-gradient(135deg, ${NAVY} 0%, #0B1E43 55%, ${NAVY} 100%)`,
        paddingTop: 148,
        paddingBottom: 80,
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative elements */}
        <div className="ambient-glow" style={{ position: 'absolute', top: '10%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(227,185,92,0.08) 0%, transparent 65%)' }} />
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'radial-gradient(#E3B95C 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          {/* Breadcrumb navigation */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 20, fontFamily: 'var(--font-mono)', fontSize: 11, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <Link to="/" style={{ color: '#94A3B8', textDecoration: 'none' }}>Home</Link>
            <span>/</span>
            <Link to="/courses" style={{ color: '#94A3B8', textDecoration: 'none' }}>Courses</Link>
            <span>/</span>
            <span style={{ color: GOLD }}>{course.short}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '8fr 4fr', gap: 64, alignItems: 'center' }} className="grid-cols-1 lg:grid-cols-2">
            <div>
              <span className="section-eyebrow" style={{ textTransform: 'uppercase', fontSize: 10.5 }}>Department of {course.dept}</span>
              <h1 style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 800,
                fontSize: 'clamp(28px, 3.5vw, 48px)',
                lineHeight: 1.15,
                color: WHITE,
                letterSpacing: '-0.02em',
                marginBottom: 16,
              }}>
                {course.name}
              </h1>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(15px, 1.2vw, 17px)', color: '#CBD5E1', lineHeight: 1.7, maxWidth: 640, marginBottom: 36 }}>
                {course.tagline}
              </p>

              {/* Fast Stats Row */}
              <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 28 }}>
                {[
                  { label: 'Duration', val: course.duration, icon: Clock },
                  { label: 'Intake / Year', val: course.intake, icon: Users },
                  { label: 'Affiliation', val: 'Periyar Univ', icon: Award },
                  { label: 'Study Mode', val: 'Full-Time', icon: BookOpen },
                ].map(stat => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(227,185,92,0.1)', border: '1px solid rgba(227,185,92,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={15} style={{ color: GOLD }} />
                      </div>
                      <div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: '#64748B', textTransform: 'uppercase' }}>{stat.label}</div>
                        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 13.5, fontWeight: 700, color: WHITE, marginTop: 2 }}>{stat.val}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Placement Banner preview */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '24px 28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <Sparkles size={14} style={{ color: GOLD }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, color: GOLD, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Placement Record</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div>
                  <div style={{ fontSize: 24, fontFamily: 'var(--font-serif)', fontWeight: 800, color: '#10B981', lineHeight: 1 }}>{course.placementStats.rate}</div>
                  <div style={{ fontSize: 11, color: '#64748B', marginTop: 4, fontFamily: 'var(--font-sans)' }}>Placement Rate</div>
                </div>
                <div>
                  <div style={{ fontSize: 24, fontFamily: 'var(--font-serif)', fontWeight: 800, color: GOLD, lineHeight: 1 }}>{course.placementStats.highestPkg}</div>
                  <div style={{ fontSize: 11, color: '#64748B', marginTop: 4, fontFamily: 'var(--font-sans)' }}>Highest Package</div>
                </div>
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: 18, paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11.5, color: '#64748B', fontFamily: 'var(--font-sans)' }}>Primary Recruiting Partner</span>
                <span style={{ fontSize: 12.5, fontFamily: 'var(--font-heading)', fontWeight: 700, color: WHITE }}>{course.placementStats.topCompany}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          MAIN CONTENT SECTION (Split layout)
      ══════════════════════════════════════════════════════ */}
      <section style={{ background: PARCHMENT, padding: '80px 0 120px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '7.8fr 4.2fr', gap: 48 }} className="grid-cols-1 lg:grid-cols-2">
            
            {/* Left Content: Tabs */}
            <div>
              {/* Tab navigation strip */}
              <div style={{ display: 'flex', gap: 8, background: '#ECE4D8', padding: 6, borderRadius: 10, marginBottom: 36, overflowX: 'auto' }} className="no-scrollbar">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'curriculum', label: 'Curriculum & Syllabus' },
                  { id: 'labs', label: 'Lab Infrastructure' },
                  { id: 'careers', label: 'Careers & Placement' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      flex: 1,
                      padding: '10px 16px',
                      borderRadius: 7,
                      border: 'none',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 700,
                      fontSize: 13.5,
                      whiteSpace: 'nowrap',
                      background: activeTab === tab.id ? NAVY : 'transparent',
                      color: activeTab === tab.id ? GOLD : '#64748B',
                      transition: 'all 0.2s',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Panels */}
              <div style={{ background: WHITE, borderRadius: 16, border: '1px solid #E2E8F0', padding: '36px', boxShadow: '0 4px 16px -4px rgba(3,15,38,0.06)' }}>
                
                {/* 1. Overview */}
                {activeTab === 'overview' && (
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 24, color: NAVY, marginBottom: 16 }}>Program Scope</h2>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: MUTED, lineHeight: 1.8, marginBottom: 28 }}>
                      {course.overview}
                    </p>

                    <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 16, color: NAVY, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 16 }}>Eligibility Criteria</h3>
                    <div style={{ padding: '16px 20px', background: '#FAFBFC', borderLeft: `4px solid ${GOLD}`, borderRadius: '0 8px 8px 0', marginBottom: 28 }}>
                      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, color: '#334155', lineHeight: 1.6 }}>{course.eligibility}</p>
                    </div>

                    <div style={{ display: 'flex', gap: 12, alignItems: 'center', borderTop: '1px solid #F1F5F9', paddingTop: 28 }}>
                      <ShieldCheck size={18} style={{ color: '#10B981' }} />
                      <span style={{ fontSize: 13.5, color: MUTED, fontFamily: 'var(--font-sans)' }}>Approved by UGC, AICTE &amp; Affiliated to {course.affiliation}</span>
                    </div>
                  </div>
                )}

                {/* 2. Curriculum */}
                {activeTab === 'curriculum' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                      <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 24, color: NAVY }}>Semester Syllabus</h2>
                      <button style={{ display: 'flex', alignItems: 'center', gap: 6, border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 13, color: GOLD_D }}>
                        <Download size={14} /> Download PDF Syllabus
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="grid-cols-1">
                      {Object.entries(course.curriculum).map(([sem, subjects]) => (
                        <div key={sem} style={{ padding: 20, borderRadius: 12, border: '1px solid #E2E8F0', background: '#FAFBFC' }}>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700, color: GOLD_D, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
                            Semester {sem.replace('sem', '')}
                          </div>
                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {subjects.map((sub, i) => (
                              <li key={i} style={{ display: 'flex', gap: 8, fontSize: 13.5, color: '#334155', fontFamily: 'var(--font-sans)', lineHeight: 1.4 }}>
                                <span style={{ color: GOLD }}>•</span>
                                {sub}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Labs */}
                {activeTab === 'labs' && (
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 24, color: NAVY, marginBottom: 20 }}>Lab &amp; Tech Infrastructure</h2>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: MUTED, lineHeight: 1.7, marginBottom: 28 }}>
                      RD National College provides state-of-the-art laboratory systems specifically tailored to each department. Our facilities are designed to mimic modern professional workplaces.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                      {course.labs.map((lab, i) => (
                        <div key={i} style={{ display: 'flex', gap: 16, padding: 20, borderRadius: 12, border: '1px solid #E2E8F0', background: '#FAFBFC' }}>
                          <div style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(227,185,92,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Cpu size={20} style={{ color: GOLD_D }} />
                          </div>
                          <div>
                            <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15.5, color: NAVY, marginBottom: 6 }}>{lab.name}</h4>
                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: MUTED, lineHeight: 1.5 }}>{lab.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Careers */}
                {activeTab === 'careers' && (
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 800, fontSize: 24, color: NAVY, marginBottom: 16 }}>Career Opportunities</h2>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: MUTED, lineHeight: 1.7, marginBottom: 28 }}>
                      Graduates of this course have a wide range of career options across top sectors. Typical roles include:
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 32 }} className="grid-cols-1">
                      {course.careers.map((role, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderRadius: 8, background: '#FAFBFC', border: '1px solid #E2E8F0' }}>
                          <CheckCircle size={15} style={{ color: '#10B981', flexShrink: 0 }} />
                          <span style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 700, color: NAVY }}>{role}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ padding: 24, borderRadius: 12, background: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.1)' }}>
                      <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15, color: NAVY, marginBottom: 6 }}>Placement Assistance</h4>
                      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: MUTED, lineHeight: 1.6 }}>
                        Our Placement Cell conducts customized workshops starting in the fourth semester, covering mock technical tests, coding training (for IT roles), and communication preparation to ensure success during campus recruitment.
                      </p>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Right Content: Sidebar Enquiry Form */}
            <div>
              <div style={{ position: 'sticky', top: 120 }}>
                {/* Form card */}
                <div style={{ background: WHITE, border: '1px solid #E2E8F0', borderRadius: 16, padding: 32, boxShadow: '0 16px 32px rgba(3,15,38,0.05)', marginBottom: 24 }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 19, color: NAVY, marginBottom: 6 }}>Quick Enquiry</h3>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: MUTED, marginBottom: 24 }}>Get program details and call advice.</p>

                  {submitted ? (
                    <div style={{ textAlign: 'center', padding: '30px 0' }}>
                      <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                        <CheckCircle size={22} style={{ color: '#10B981' }} />
                      </div>
                      <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 16, color: NAVY, marginBottom: 6 }}>Enquiry Sent!</h4>
                      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: MUTED }}>Our counsellors will call you shortly.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleEnquiry} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                      <div>
                        <label style={{ fontFamily: 'var(--font-heading)', fontSize: 12, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 6 }}>Full Name *</label>
                        <input
                          type="text"
                          required
                          className="form-input-premium"
                          placeholder="Your name"
                          value={enquiryForm.name}
                          onChange={e => setEnquiryForm(d => ({ ...d, name: e.target.value }))}
                          style={{ padding: '10px 14px', fontSize: 13.5 }}
                        />
                      </div>
                      <div>
                        <label style={{ fontFamily: 'var(--font-heading)', fontSize: 12, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 6 }}>Phone Number *</label>
                        <input
                          type="tel"
                          required
                          className="form-input-premium"
                          placeholder="Phone number"
                          value={enquiryForm.phone}
                          onChange={e => setEnquiryForm(d => ({ ...d, phone: e.target.value }))}
                          style={{ padding: '10px 14px', fontSize: 13.5 }}
                        />
                      </div>
                      <div>
                        <label style={{ fontFamily: 'var(--font-heading)', fontSize: 12, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 6 }}>Email *</label>
                        <input
                          type="email"
                          required
                          className="form-input-premium"
                          placeholder="your@email.com"
                          value={enquiryForm.email}
                          onChange={e => setEnquiryForm(d => ({ ...d, email: e.target.value }))}
                          style={{ padding: '10px 14px', fontSize: 13.5 }}
                        />
                      </div>
                      <div>
                        <label style={{ fontFamily: 'var(--font-heading)', fontSize: 12, fontWeight: 700, color: NAVY, display: 'block', marginBottom: 6 }}>Message</label>
                        <textarea
                          className="form-input-premium"
                          placeholder="Any questions..."
                          rows={2}
                          value={enquiryForm.query}
                          onChange={e => setEnquiryForm(d => ({ ...d, query: e.target.value }))}
                          style={{ padding: '10px 14px', fontSize: 13.5, resize: 'vertical' }}
                        />
                      </div>
                      <button type="submit" className="btn-premium-primary" style={{ padding: '12px', fontSize: 13.5, justifyContent: 'center' }}>
                        Send Request <ArrowRight size={14} />
                      </button>
                    </form>
                  )}
                </div>

                {/* Direct Action card */}
                <div style={{ background: NAVY, borderRadius: 16, padding: '24px 28px', border: '1px solid rgba(255,255,255,0.08)', color: WHITE }}>
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15.5, color: GOLD, marginBottom: 8 }}>Ready to apply?</h4>
                  <p style={{ fontSize: 13, color: '#94A3B8', lineHeight: 1.5, marginBottom: 20 }}>Secure your seats for the upcoming academic session. Admissions are strictly based on qualifying marks.</p>
                  <Link to="/admissions" className="btn-premium-primary" style={{ display: 'flex', justifyContent: 'center', width: '100%', padding: '11px', fontSize: 13.5 }}>
                    Admissions 2026–27
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
