import './About.css';

function About() {
  const team = [
    { name: 'Dr. James Wilson', role: 'Head of Department', expertise: 'AI & Machine Learning', emoji: '👨‍🏫' },
    { name: 'Prof. Linda Park', role: 'Senior Lecturer', expertise: 'Web Development', emoji: '👩‍💼' },
    { name: 'Mr. David Smith', role: 'Lecturer', expertise: 'Networking & Security', emoji: '👨‍💻' },
    { name: 'Ms. Priya Sharma', role: 'Lecturer', expertise: 'Database Systems', emoji: '👩‍🏫' },
    { name: 'Mr. Alex Turner', role: 'Lab Instructor', expertise: 'Programming', emoji: '🧑‍💻' },
    { name: 'Ms. Rachel Kim', role: 'Teaching Assistant', expertise: 'Cloud Computing', emoji: '👩‍💻' },
  ];

  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">🏫 About Us</span>
          <h1 className="section-title">Our Story & Mission</h1>
          <p className="section-subtitle">Dedicated to shaping the next generation of technology leaders</p>
        </div>
      </section>

      <section className="about-mission" id="mission">
        <div className="container">
          <div className="mission-grid">
            <div className="glass-card mission-card">
              <span className="mission-icon">🎯</span>
              <h3>Our Mission</h3>
              <p>To provide world-class ICT education that empowers students with practical, industry-ready skills. We believe in learning by doing, fostering innovation, and building a community of tech enthusiasts.</p>
            </div>
            <div className="glass-card mission-card">
              <span className="mission-icon">👁️</span>
              <h3>Our Vision</h3>
              <p>To become the leading ICT education hub, recognized globally for producing skilled technologists who drive digital transformation and contribute meaningfully to society.</p>
            </div>
            <div className="glass-card mission-card">
              <span className="mission-icon">💎</span>
              <h3>Our Values</h3>
              <p>Excellence in teaching, inclusivity in learning, innovation in practice, and integrity in everything we do. We foster curiosity and critical thinking in every student.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-story" id="story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <span className="section-badge">📖 Our Journey</span>
              <h2 className="section-title" style={{ textAlign: 'left' }}>From Classroom to Career</h2>
              <p>Founded in 2015, ICT Academy started with a simple vision: make technology education accessible to everyone. What began as a small classroom with 20 students has grown into a thriving institution with over 500 enrolled learners.</p>
              <p>Our curriculum is continuously updated to reflect the latest industry trends. We partner with leading tech companies to ensure our graduates are job-ready from day one.</p>
              <div className="story-highlights">
                <div className="highlight"><span>📅</span> Est. 2015</div>
                <div className="highlight"><span>🏆</span> Award-Winning</div>
                <div className="highlight"><span>🌍</span> Global Community</div>
              </div>
            </div>
            <div className="story-visual">
              <div className="visual-card v1">💡 Innovation</div>
              <div className="visual-card v2">🚀 Growth</div>
              <div className="visual-card v3">🌟 Excellence</div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-team" id="team">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">👥 Our Team</span>
            <h2 className="section-title">Meet Our Instructors</h2>
            <p className="section-subtitle">Learn from passionate professionals who are experts in their fields</p>
          </div>
          <div className="team-grid">
            {team.map((member, i) => (
              <div key={i} className="glass-card team-card">
                <span className="team-avatar">{member.emoji}</span>
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <span className="team-expertise">{member.expertise}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
