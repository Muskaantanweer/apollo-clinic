import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate, useParams } from 'react-router-dom';

// --- 1. DATA STRUCTURES (Specialties & Doctors) ---
const specialtiesData = [
  { id: 'cardiology', name: 'Cardiology (Heart)', icon: '❤️', desc: 'Consult for heart failure, chest pain, high BP', doctors: ['Dr. Vikram Sharma (Senior Cardiologist)', 'Dr. Anjali Desai (Heart Surgeon)'] },
  { id: 'dermatology', name: 'Dermatology (Skin)', icon: '✨', desc: 'Skin infections, acne, hair fall, allergy', doctors: ['Dr. Rahul Mehta (Skin Specialist)', 'Dr. Priya Rao (Cosmetologist)'] },
  { id: 'pediatrics', name: 'Pediatrics (Children)', icon: '👶', desc: 'Child growth, vaccination, infant fever', doctors: ['Dr. Rebekaa Salvatore (Child Specialist)', 'Dr. Amit Verma (Neonatologist)'] },
  { id: 'neurology', name: 'Neurology (Brain)', icon: '🧠', desc: 'Headache, stroke, nerve pain, sleep disorders', doctors: ['Dr. Freya Mikaelson (Neurologist)', 'Dr. K. K. Mishra (Brain Surgeon)'] },
  { id: 'orthopedics', name: 'Orthopedics (Bones)', icon: '🦴', desc: 'Fractures, joint pain, arthritis, back pain', doctors: ['Dr. Sunil Gupta (Bone Specialist)', 'Dr. Neha Singh (Joint Surgeon)'] },
  { id: 'gastroenterology', name: 'Gastroenterology', icon: '🍏', desc: 'Stomach pain, acidity, liver problems', doctors: ['Dr. Rajesh Patel (Gastro Specialist)'] }
];

// All doctors list for global search
const allDoctors = specialtiesData.flatMap(spec => 
  spec.doctors.map(docName => ({ name: docName, specialty: spec.name, specId: spec.id }))
);

// --- 2. PAGES COMPONENTS ---

// --- HOME PAGE (With Find Doctor Search & Services Shortcut) ---
const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  // Live filter for finding doctors
  const filteredDoctors = allDoctors.filter(doc =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={styles.container}>
      {/* Hero & Find Doctor Section */}
      <div style={styles.heroSection}>
        <h1 style={styles.heroTitle}>Your Health, Our World 🌍</h1>
        <p style={styles.heroSub}>Consult top specialists, buy medicines, and manage healthcare services 24/7</p>
        
        {/* Creative Search Bar to FIND DOCTOR */}
        <div style={styles.searchContainer}>
          <span style={{ marginRight: '10px' }}>🔍</span>
          <input 
            type="text" 
            placeholder="Search Doctors or Specialties (e.g., Vikram, Heart, Skin)..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        {/* Live Search Results Overlay */}
        {searchQuery && (
          <div style={styles.searchResultsDropdown}>
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doc, idx) => (
                <div 
                  key={idx} 
                  style={styles.searchResultItem}
                  onClick={() => navigate(`/specialties/${doc.specId}`)}
                >
                  <strong>{doc.name}</strong> — <span style={{color: '#0284c7'}}>{doc.specialty}</span>
                </div>
              ))
            ) : (
              <div style={{ padding: '10px', color: '#64748b' }}>No doctors found!</div>
            )}
          </div>
        )}
      </div>

      {/* Quick Services Grid */}
      <h2 style={styles.sectionHeading}>⚡ Quick Healthcare Ecosystem</h2>
      <div style={styles.servicesGrid}>
        <div style={{...styles.serviceCard, borderLeft: '5px solid #10b981'}} onClick={() => navigate('/buy-medicine')}>
          <div style={styles.serviceIcon}>💊</div>
          <h3>Buy Medicine</h3>
          <p>Flat 20% off on premium medicines</p>
        </div>
        <div style={{...styles.serviceCard, borderLeft: '5px solid #8b5cf6'}} onClick={() => navigate('/insurance')}>
          <div style={styles.serviceIcon}>🛡️</div>
          <h3>Health Insurance</h3>
          <p>₹5 Lakh cover starting @ ₹14/day</p>
        </div>
        <div style={{...styles.serviceCard, borderLeft: '5px solid #f59e0b'}} onClick={() => navigate('/credit-card')}>
          <div style={styles.serviceIcon}>💳</div>
          <h3>Health Credit Card</h3>
          <p>Unlimited cashback on medical bills</p>
        </div>
        <div style={{...styles.serviceCard, borderLeft: '5px solid #ec4899'}} onClick={() => navigate('/membership')}>
          <div style={styles.serviceIcon}>👑</div>
          <h3>One Membership</h3>
          <p>Free online consultations for family</p>
        </div>
      </div>

      {/* Specialties Section */}
      <h2 style={styles.sectionHeading}>⚕️ Explore Specialties</h2>
      <div style={styles.specialtiesGrid}>
        {specialtiesData.map((spec) => (
          <div key={spec.id} style={styles.specCard} onClick={() => navigate(`/specialties/${spec.id}`)}>
            <div style={styles.specIcon}>{spec.icon}</div>
            <h3 style={styles.specName}>{spec.name}</h3>
            <p style={styles.specDesc}>{spec.desc}</p>
            <span style={styles.viewDocBtn}>View Doctors →</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- BUY MEDICINE PAGE ---
const BuyMedicine = () => (
  <div style={styles.pageWrapper}>
    <div style={{...styles.creativeHero, background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)'}}>
      <h2 style={{color: '#065f46'}}>💊 Neuro Pharmacy 24/7</h2>
      <p style={{color: '#047857'}}>Upload prescription or search medicines with massive discounts</p>
    </div>
    <div style={styles.cardContent}>
      <h3>🔥 Hot Deals Today</h3>
      <div style={styles.productGrid}>
        <div style={styles.productCard}><h4>Multivitamins Combo</h4><p style={styles.price}>₹299 <del>₹450</del></p><button style={styles.cartBtn} onClick={() => alert('Added to cart')}>Add to Cart</button></div>
        <div style={styles.productCard}><h4>Digital Thermometer</h4><p style={styles.price}>₹149 <del>₹250</del></p><button style={styles.cartBtn} onClick={() => alert('Added to cart')}>Add to Cart</button></div>
        <div style={styles.productCard}><h4>Ayurvedic Immunity Booster</h4><p style={styles.price}>₹399 <del>₹500</del></p><button style={styles.cartBtn} onClick={() => alert('Added to cart')}>Add to Cart</button></div>
      </div>
    </div>
  </div>
);

// --- INSURANCE PAGE ---
const Insurance = () => (
  <div style={styles.pageWrapper}>
    <div style={{...styles.creativeHero, background: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)'}}>
      <h2 style={{color: '#5b21b6'}}>🛡️ Neuro Health Secure</h2>
      <p style={{color: '#6d28d9'}}>Cashless treatment at 10,000+ top hospitals in India</p>
    </div>
    <div style={styles.cardContent}>
      <h3>Choose Your Perfect Shield</h3>
      <div style={styles.productGrid}>
        <div style={styles.productCard}><h4>Family Floater Plan</h4><p>Cover up to ₹10 Lakhs</p><button style={{...styles.cartBtn, backgroundColor: '#7c3aed'}} onClick={() => alert('Our agent will call you within 15 mins!')}>Get Free Quote</button></div>
        <div style={styles.productCard}><h4>Parents Special Plan</h4><p>Pre-existing diseases covered</p><button style={{...styles.cartBtn, backgroundColor: '#7c3aed'}} onClick={() => alert('Our agent will call you within 15 mins!')}>Get Free Quote</button></div>
      </div>
    </div>
  </div>
);

// --- CREDIT CARD PAGE ---
const CreditCard = () => (
  <div style={styles.pageWrapper}>
    <div style={{...styles.creativeHero, background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)'}}>
      <h2 style={{color: '#92400e'}}>💳 Neuro-Cobranded Health Card</h2>
      <p style={{color: '#b45309'}}>Convert medical expenses into 0% No-Cost EMIs instantly</p>
    </div>
    <div style={{...styles.cardContent, textAlign: 'center'}}>
      <div style={styles.creditCardUI}>
        <div style={{fontSize: '20px', fontWeight: 'bold'}}>NEURO HEALTH CARD</div>
        <div style={{margin: '30px 0', fontSize: '18px', letterSpacing: '2px'}}>XXXX XXXX XXXX 2026</div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '12px'}}><span>NIKKY KUMAR</span><span>VALID THRU: 12/31</span></div>
      </div>
      <button style={{...styles.bookNowBtn, padding: '12px 30px', fontSize: '16px', background: '#d97706'}} onClick={() => alert('Application submitted! Check your SMS for eligibility.')}>Apply Instantly Now</button>
    </div>
  </div>
);

// --- MEMBERSHIP PAGE ---
const Membership = () => (
  <div style={styles.pageWrapper}>
    <div style={{...styles.creativeHero, background: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)'}}>
      <h2 style={{color: '#9d174d'}}>👑 Neuro Club Elite Membership</h2>
      <p style={{color: '#be185d'}}>Become a VIP Member and unlock premium health privileges</p>
    </div>
    <div style={styles.cardContent}>
      <h3>✨ Exclusive Club Benefits</h3>
      <ul style={{lineHeight: '2', fontSize: '16px', color: '#334155'}}>
        <li>🚀 <strong>Zero Consultation Fees</strong> for up to 6 family members.</li>
        <li>🚚 <strong>Free Super-Fast Delivery</strong> on all orders from Neuro Pharmacy.</li>
        <li>🧬 <strong>Free Home Sample Collection</strong> for Annual Health Checkups.</li>
      </ul>
      <div style={{textAlign: 'center', marginTop: '30px'}}>
        <button style={{...styles.bookNowBtn, background: '#db2777', padding: '12px 40px'}} onClick={() => alert('Welcome to Elite Club! Payment portal coming soon.')}>Join Elite Club @ ₹999/year</button>
      </div>
    </div>
  </div>
);

// --- OTHER EXISTING PAGES (SpecialtyDetail, About, Appointment) ---
const SpecialtyDetail = () => {
  const { specialtyId } = useParams();
  const specialty = specialtiesData.find(s => s.id === specialtyId);
  const navigate = useNavigate();

  if (!specialty) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Specialty not found!</h2>;

  return (
    <div style={styles.sectionCard}>
      <h2 style={styles.sectionTitle}>{specialty.name} Specialists</h2>
      <div style={styles.doctorList}>
        {specialty.doctors.map((doc, index) => (
          <div key={index} style={styles.docItem}>
            <h3>{doc}</h3>
            <p style={{ color: '#0ea5e9', margin: '5px 0' }}>⭐⭐⭐⭐⭐ (Verified)</p>
            <button style={styles.bookNowBtn} onClick={() => navigate('/appointment')}>Book Video Consult</button>
          </div>
        ))}
      </div>
      <Link to="/" style={styles.backHomeBtn}>← Back to Home</Link>
    </div>
  );
};

const About = () => (
  <div style={styles.aboutContainer}>
    <div style={styles.aboutHeader}>
      <h2>About NEURO WORLD 24/7</h2>
      <p>Bringing World-Class Healthcare directly to your Home</p>
    </div>
    <p style={styles.aboutText}>Welcome to <strong>NEURO WORLD 24/7</strong>, your trusted partner in digital and physical healthcare ecosystem. We bridge the gap between top-tier medical specialists and patients in need—anytime, anywhere.</p>
  </div>
);

const Appointment = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', specialty: 'neurology', date: '' });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`सफलतापूर्वक! ${formData.name} आपका अपॉइंटमेंट बुक हो गया है।`);
    setFormData({ name: '', phone: '', specialty: 'neurology', date: '' });
  };

  return (
    <div style={styles.formContainer}>
      <h2 style={styles.formTitle}>📅 Online Appointment Booking</h2>
      <form onSubmit={handleSubmit} style={styles.mainForm}>
        <div style={styles.inputGroup}><label style={styles.label}>Patient Name:</label><input type="text" required placeholder="Enter name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} style={styles.input}/></div>
        <div style={styles.inputGroup}><label style={styles.label}>Phone:</label><input type="tel" required placeholder="Enter mobile" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} style={styles.input}/></div>
        <div style={styles.inputGroup}><label style={styles.label}>Department:</label><select value={formData.specialty} onChange={(e) => setFormData({...formData, specialty: e.target.value})} style={styles.input}>{specialtiesData.map(s => (<option key={s.id} value={s.id}>{s.name}</option>))}</select></div>
        <div style={styles.inputGroup}><label style={styles.label}>Date:</label><input type="date" required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} style={styles.input}/></div>
        <button type="submit" style={styles.submitFormBtn}>Confirm & Book Slot</button>
      </form>
    </div>
  );
};

// --- 3. NAVBAR COMPONENT ---
const Navbar = () => {
  const location = useLocation();
  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'Medicines', path: '/buy-medicine' },
    { label: 'Insurance', path: '/insurance' },
    { label: 'Credit Card', path: '/credit-card' },
    { label: 'Membership', path: '/membership' },
    { label: 'About Us', path: '/aboutus' }
  ];

  return (
    <nav style={styles.navbar}>
      <Link to="/" style={{textDecoration: 'none'}}><div style={styles.logo}>NEURO WORLD 24/7</div></Link>
      <div style={styles.navLinks}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.label} to={item.path} style={{...styles.navLink, ...(isActive ? styles.activeNavLink : {})}}>
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

// --- MAIN APP ROUTING ---
export default function App() {
  return (
    <Router>
      <div style={styles.appContainer}>
        <Navbar />
        <main style={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/specialties/:specialtyId" element={<SpecialtyDetail />} />
            <Route path="/buy-medicine" element={<BuyMedicine />} />
            <Route path="/insurance" element={<Insurance />} />
            <Route path="/credit-card" element={<CreditCard />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/aboutus" element={<About />} />
            <Route path="/appointment" element={<Appointment />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

// --- 4. ADVANCED CREATIVE CSS STYLES ---
const styles = {
  appContainer: { fontFamily: "'Segoe UI', Roboto, sans-serif", minHeight: '100vh', backgroundColor: '#f1f5f9', margin: 0 },
  navbar: { backgroundColor: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 40px', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 1000 },
  logo: { color: '#0284c7', fontSize: '22px', fontWeight: 'bold' },
  navLinks: { display: 'flex', gap: '15px' },
  navLink: { color: '#475569', textDecoration: 'none', fontSize: '14px', fontWeight: '500', padding: '8px 12px', borderRadius: '6px' },
  activeNavLink: { color: '#0284c7', backgroundColor: '#f0f9ff', fontWeight: 'bold' },
  mainContent: { padding: '30px 20px', display: 'flex', justifyContent: 'center' },
  container: { width: '100%', maxWidth: '1200px' },
  
  // Search and Hero Design
  heroSection: { position: 'relative', textAlign: 'center', padding: '50px 20px', background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)', color: '#ffffff', borderRadius: '20px', marginBottom: '35px', boxShadow: '0 10px 15px -3px rgba(3,105,161,0.3)' },
  heroTitle: { fontSize: '36px', margin: '0 0 10px 0', color: '#fff' },
  heroSub: { fontSize: '16px', color: '#e0f2fe', margin: '0 0 25px 0' },
  searchContainer: { display: 'flex', alignItems: 'center', backgroundColor: '#ffffff', padding: '12px 20px', borderRadius: '50px', width: '100%', maxWidth: '600px', margin: '0 auto', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
  searchInput: { border: 'none', outline: 'none', width: '100%', fontSize: '16px', color: '#334155' },
  searchResultsDropdown: { position: 'absolute', top: '80%', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '600px', backgroundColor: '#ffffff', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.15)', zIndex: 5, textAlign: 'left', overflow: 'hidden', color: '#334155' },
  searchResultItem: { padding: '15px 20px', borderBottom: '1px solid #f1f5f9', cursor: 'pointer', transition: 'background 0.2s', ':hover': { backgroundColor: '#f8fafc' } },

  // Services Layout
  sectionHeading: { fontSize: '22px', color: '#1e293b', margin: '30px 0 15px 0', fontWeight: '600' },
  servicesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px' },
  serviceCard: { backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', cursor: 'pointer', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', transition: 'transform 0.2s' },
  serviceIcon: { fontSize: '32px', marginBottom: '10px' },

  // Specialties Layout
  specialtiesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' },
  specCard: { backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' },
  specIcon: { fontSize: '36px', marginBottom: '12px' },
  specName: { fontSize: '18px', color: '#0f172a', margin: '0 0 8px 0' },
  specDesc: { fontSize: '14px', color: '#64748b', height: '42px', overflow: 'hidden' },
  viewDocBtn: { fontSize: '14px', color: '#0284c7', fontWeight: '600' },

  // Inner Pages Layout Template
  pageWrapper: { backgroundColor: '#ffffff', borderRadius: '20px', width: '100%', maxWidth: '900px', overflow: 'hidden', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' },
  creativeHero: { padding: '40px', textAlign: 'center' },
  cardContent: { padding: '40px' },
  productGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' },
  productCard: { border: '1px solid #e2e8f0', padding: '20px', borderRadius: '12px', textAlign: 'center', backgroundColor: '#f8fafc' },
  price: { fontWeight: 'bold', color: '#10b981', fontSize: '18px' },
  cartBtn: { backgroundColor: '#10b981', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', width: '100%', marginTop: '10px' },
  
  // Custom Credit Card UI
  creditCardUI: { background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', color: 'white', width: '350px', height: '200px', borderRadius: '15px', padding: '25px', margin: '0 auto 30px auto', boxShadow: '0 10px 20px rgba(0,0,0,0.2)', textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' },

  // Forms & Existing
  sectionCard: { backgroundColor: '#ffffff', borderRadius: '12px', padding: '40px', width: '100%', maxWidth: '700px' },
  sectionTitle: { fontSize: '28px', color: '#0f172a' },
  doctorList: { display: 'flex', flexDirection: 'column', gap: '20px', margin: '20px 0' },
  docItem: { backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '20px' },
  bookNowBtn: { backgroundColor: '#0284c7', color: '#ffffff', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' },
  backHomeBtn: { display: 'inline-block', color: '#64748b', textDecoration: 'none', marginTop: '20px' },
  aboutContainer: { backgroundColor: '#ffffff', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '800px' },
  aboutHeader: { textAlign: 'center', marginBottom: '20px' },
  aboutText: { lineHeight: '1.7', color: '#334155' },
  formContainer: { backgroundColor: '#ffffff', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '500px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' },
  formTitle: { marginBottom: '20px', fontSize: '22px' },
  mainForm: { display: 'flex', flexDirection: 'column', gap: '15px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '5px' },
  label: { fontSize: '14px', fontWeight: '600' },
  input: { padding: '10px', border: '1px solid #cbd5e1', borderRadius: '6px' },
  submitFormBtn: { backgroundColor: '#10b981', color: 'white', border: 'none', padding: '12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }
};
