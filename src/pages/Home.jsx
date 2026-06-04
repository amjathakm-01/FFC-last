import { Link } from 'react-router-dom';
import heroBg from '../assets/hero-bg.png';
import './Home.css';

function Home() {
  const courses = [
    { icon: '🧒', title: 'FFC Kids Pack', desc: 'Fun, interactive ICT basics for young learners to build digital confidence' },
    { icon: '🎨', title: 'Web Designing', desc: 'Create stunning websites with HTML, CSS, and modern design tools' },
    { icon: '💻', title: 'Programming', desc: 'Learn coding fundamentals with Python, JavaScript, and more' },
    { icon: '🎓', title: 'ICT for University Students', desc: 'Advanced ICT skills to excel in university coursework and projects' },
    { icon: '💼', title: 'ICT for Workers', desc: 'Practical digital skills for workplace productivity and career growth' },
  ];

  const stats = [
    { number: '6', label: 'Grade Levels (Gr 6–11)' },
    { number: '5+', label: 'Specialized Courses' },
    { number: '500+', label: 'Students Trained' },
    { number: '100%', label: 'Dedication' },
  ];

  const testimonials = [
    { name: 'Kavisha P.', role: 'Grade 9 Student', text: 'FFC made ICT so fun and easy! I built my first website here and now I love coding.', avatar: '👩‍💻' },
    { name: 'Nadeesha S.', role: 'University Student', text: 'The university ICT course helped me with my assignments and projects. Highly recommend!', avatar: '👨‍💻' },
    { name: 'Ruwan D.', role: 'Working Professional', text: 'I improved my Excel and digital skills which helped me get a promotion at work.', avatar: '👨‍🎓' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section" id="hero">
        <div className="hero-bg-wrapper">
          <img src={heroBg} alt="" className="hero-bg-img" />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-particles">
          {[...Array(6)].map((_, i) => <div key={i} className={`particle p${i + 1}`}></div>)}
        </div>
        <div className="container hero-content">
          <div className="hero-text">
            <span className="section-badge">👨‍👩‍👧‍👦 Welcome to Family and Friend Center</span>
            <h1 className="hero-title">
              Building <span className="gradient-text">Digital Skills</span> for Every Age
            </h1>
            <p className="hero-desc">
              From Grade 6 students to university learners and working professionals —
              FFC provides quality ICT education for everyone in the family.
            </p>
            <div className="hero-actions">
              <Link to="/courses" className="btn btn-primary" id="hero-explore-btn">
                Explore Courses →
              </Link>
              <Link to="/school-classes" className="btn btn-outline" id="hero-learn-btn">
                School Classes (Gr 6–11)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section" id="stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div key={i} className="stat-item" style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Overview */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Programs</span>
            <h2 className="section-title">What We Offer</h2>
            <p className="section-subtitle">
              Courses tailored for kids, students, and working professionals
            </p>
          </div>
          <div className="features-grid five-col">
            {courses.map((f, i) => (
              <div key={i} className="glass-card feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <Link to="/courses" className="feature-link">Learn more →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Classes Preview */}
      <section className="why-section" id="ict-preview">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">📖 School Curriculum</span>
            <h2 className="section-title">School Classes — Grade 6 to 11</h2>
            <p className="section-subtitle">Comprehensive classes aligned with school syllabus</p>
          </div>
          <div className="grade-preview-grid">
            {['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11'].map((grade, i) => (
              <Link to="/school-classes" key={i} className="why-card grade-card">
                <div className="why-icon">📘</div>
                <h3>{grade}</h3>
                <p>School Class</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why FFC */}
      <section className="features-section" id="why-ffc">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Why FFC</span>
            <h2 className="section-title">Why Choose Us?</h2>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon">👨‍👩‍👧‍👦</div>
              <h3>Family-Friendly</h3>
              <p>A warm, supportive learning environment for all ages.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">🎯</div>
              <h3>Hands-On Learning</h3>
              <p>Practical projects and real-world exercises, not just theory.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">👨‍🏫</div>
              <h3>Expert Teachers</h3>
              <p>Experienced ICT instructors passionate about teaching.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">💰</div>
              <h3>Affordable Fees</h3>
              <p>Quality ICT education at prices families can afford.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section" id="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Testimonials</span>
            <h2 className="section-title">What Our Students Say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card testimonial-card">
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <span className="testimonial-avatar">{t.avatar}</span>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="cta">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Join the FFC Family?</h2>
            <p>Enroll today and start building your digital future with us</p>
            <Link to="/contact" className="btn btn-primary" id="cta-enroll-btn">
              Join Now →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
