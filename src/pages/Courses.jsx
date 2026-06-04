import { useState } from 'react';
import './Courses.css';

function Courses() {
  const [enrollModal, setEnrollModal] = useState(null);
  const [enrollForm, setEnrollForm] = useState({ name: '', email: '', phone: '' });
  const [enrollSuccess, setEnrollSuccess] = useState(false);

  const courses = [
    { icon: '🧒', title: 'FFC Kids Pack', level: 'Beginner', duration: '12 Weeks', desc: 'Fun, interactive ICT basics for young learners to build digital confidence.', topics: ['Computer Basics', 'Scratch Programming', 'Safe Internet', 'Digital Art'], color: '#0891b2' },
    { icon: '🎨', title: 'Web Designing', level: 'Beginner to Intermediate', duration: '10 Weeks', desc: 'Create stunning websites with HTML, CSS, and modern design tools.', topics: ['HTML & CSS', 'Responsive Design', 'UI/UX Basics', 'Web Hosting'], color: '#c026d3' },
    { icon: '💻', title: 'Programming', level: 'Intermediate', duration: '14 Weeks', desc: 'Learn coding fundamentals with Python, JavaScript, and more.', topics: ['Logic Building', 'Python Basics', 'JavaScript', 'Problem Solving'], color: '#059669' },
    { icon: '🤖', title: 'Robotics & Arduino', level: 'Beginner to Intermediate', duration: '16 Weeks', desc: 'Hands-on robotics course for ages 12–18. Build real robots using Arduino boards, sensors, motors and more — 100% practical learning!', topics: ['Arduino Board Basics', 'Sensors & Motors', 'Circuit Building', 'Coding for Robots', 'Mini Robot Projects'], color: '#7c3aed', age: 'Ages 12–18' },
    { icon: '🎓', title: 'ICT for University Students', level: 'Advanced', duration: '8 Weeks', desc: 'Advanced ICT skills to excel in university coursework and projects.', topics: ['Academic Research Tools', 'Data Analysis', 'Advanced Office', 'Presentation Skills'], color: '#2563eb' },
    { icon: '💼', title: 'ICT for Workers', level: 'Intermediate', duration: '6 Weeks', desc: 'Practical digital skills for workplace productivity and career growth.', topics: ['Excel Mastery', 'Email Etiquette', 'Cloud Collaboration', 'Digital Productivity'], color: '#d97706' },
  ];

  const getLevelClass = (level) => {
    if (level === 'Beginner') return 'level-beginner';
    if (level === 'Intermediate') return 'level-intermediate';
    return 'level-advanced';
  };

  const handleEnroll = (e) => {
    e.preventDefault();
    const enrollment = {
      name: enrollForm.name,
      email: enrollForm.email,
      phone: enrollForm.phone,
      course: enrollModal,
      date: new Date().toLocaleDateString(),
    };
    const existing = JSON.parse(localStorage.getItem('enrollments') || '[]');
    existing.push(enrollment);
    localStorage.setItem('enrollments', JSON.stringify(existing));
    setEnrollForm({ name: '', email: '', phone: '' });
    setEnrollSuccess(true);
    setTimeout(() => {
      setEnrollSuccess(false);
      setEnrollModal(null);
    }, 2000);
  };

  return (
    <div className="courses-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">📚 Our Programs</span>
          <h1 className="section-title">Explore Our Courses</h1>
          <p className="section-subtitle">Industry-relevant ICT courses designed to equip you with in-demand skills</p>
        </div>
      </section>

      <section className="courses-content" id="courses-list">
        <div className="container">
          <div className="courses-grid">
            {courses.map((course, i) => (
              <div key={i} className="glass-card course-card" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="course-header">
                  <span className="course-icon" style={{ background: `${course.color}15`, color: course.color }}>{course.icon}</span>
                  <span className={`course-level ${getLevelClass(course.level)}`}>{course.level}</span>
                </div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-desc">{course.desc}</p>
                <div className="course-topics">
                  {course.topics.map((topic, j) => (
                    <span key={j} className="topic-tag">{topic}</span>
                  ))}
                </div>
                <div className="course-footer">
                  <span className="course-duration">⏱️ {course.duration}</span>
                  <button className="btn btn-primary btn-sm" onClick={() => setEnrollModal(course.title)}>Enroll</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enrollment Modal */}
      {enrollModal && (
        <div className="modal-overlay" onClick={() => setEnrollModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            {enrollSuccess ? (
              <div className="modal-success">
                <span>✅</span>
                <h3>Enrolled Successfully!</h3>
                <p>You've been enrolled in {enrollModal}</p>
              </div>
            ) : (
              <>
                <h2>Enroll in {enrollModal}</h2>
                <p className="modal-subtitle">Fill in your details to complete enrollment</p>
                <form onSubmit={handleEnroll}>
                  <div className="form-group">
                    <label htmlFor="enroll-name">Full Name</label>
                    <input type="text" id="enroll-name" placeholder="Your name" required value={enrollForm.name} onChange={(e) => setEnrollForm({...enrollForm, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="enroll-email">Email</label>
                    <input type="email" id="enroll-email" placeholder="your@email.com" required value={enrollForm.email} onChange={(e) => setEnrollForm({...enrollForm, email: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="enroll-phone">Phone Number</label>
                    <input type="tel" id="enroll-phone" placeholder="Your phone number" required value={enrollForm.phone} onChange={(e) => setEnrollForm({...enrollForm, phone: e.target.value})} />
                  </div>
                  <div className="modal-actions">
                    <button type="button" className="btn btn-outline" onClick={() => setEnrollModal(null)}>Cancel</button>
                    <button type="submit" className="btn btn-primary">Confirm Enrollment</button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Courses;
