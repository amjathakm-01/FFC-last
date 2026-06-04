import { useState } from 'react';
import './SchoolClasses.css';

function SchoolClasses() {
  const [enrollModal, setEnrollModal] = useState(null);
  const [enrollForm, setEnrollForm] = useState({ name: '', email: '', phone: '' });
  const [enrollSuccess, setEnrollSuccess] = useState(false);

  const subjects = [
    { grade: 'Grade 06', title: 'Introduction to ICT', desc: 'Basic understanding of computers, input/output devices, and internet safety.', color: '#0891b2' },
    { grade: 'Grade 07', title: 'Digital Literacy', desc: 'Working with word processors, basic presentations, and understanding operating systems.', color: '#059669' },
    { grade: 'Grade 08', title: 'Logical Thinking', desc: 'Introduction to flowcharts, basic spreadsheets, and simple visual programming.', color: '#d97706' },
    { grade: 'Grade 09', title: 'Programming Basics', desc: 'Deeper dive into algorithms, programming concepts, and internet technologies.', color: '#7c3aed' },
    { grade: 'Grade 10', title: 'O/L Syllabus Part 1', desc: 'Core O/L topics: Data representation, systems analysis, databases, and programming.', color: '#2563eb' },
    { grade: 'Grade 11', title: 'O/L Syllabus Part 2', desc: 'Advanced O/L topics: Web designing, ICT in society, and past paper revisions.', color: '#dc2626' },
  ];

  const handleEnroll = (e) => {
    e.preventDefault();
    const enrollment = {
      name: enrollForm.name,
      email: enrollForm.email,
      phone: enrollForm.phone,
      course: enrollModal + ' (School Class)',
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
    <div className="subjects-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">🏫 School Curriculum</span>
          <h1 className="section-title">School Classes (Gr 06 - 11)</h1>
          <p className="section-subtitle">Comprehensive classes aligned with the school syllabus</p>
        </div>
      </section>

      <section className="subjects-content">
        <div className="container">
          <div className="subjects-grid">
            {subjects.map((sub, i) => (
              <div key={i} className="glass-card subject-card" style={{ animationDelay: `${i * 0.1}s`, borderTop: `4px solid ${sub.color}` }}>
                <div className="subject-grade" style={{ color: sub.color }}>{sub.grade}</div>
                <h3 className="subject-title">{sub.title}</h3>
                <p className="subject-desc">{sub.desc}</p>
                <button className="btn btn-primary" onClick={() => setEnrollModal(sub.grade)} style={{background: sub.color, width: '100%', marginTop: '1rem', justifyContent: 'center'}}>
                  Join Class
                </button>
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
                <p>You've joined the {enrollModal} class</p>
              </div>
            ) : (
              <>
                <h2>Join {enrollModal} Class</h2>
                <p className="modal-subtitle">Fill in your details to register</p>
                <form onSubmit={handleEnroll}>
                  <div className="form-group">
                    <label htmlFor="enroll-name">Student Name</label>
                    <input type="text" id="enroll-name" placeholder="Student name" required value={enrollForm.name} onChange={(e) => setEnrollForm({...enrollForm, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="enroll-email">Email (or Parent's Email)</label>
                    <input type="email" id="enroll-email" placeholder="your@email.com" required value={enrollForm.email} onChange={(e) => setEnrollForm({...enrollForm, email: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="enroll-phone">Phone Number</label>
                    <input type="tel" id="enroll-phone" placeholder="Your phone number" required value={enrollForm.phone} onChange={(e) => setEnrollForm({...enrollForm, phone: e.target.value})} />
                  </div>
                  <div className="modal-actions">
                    <button type="button" className="btn btn-outline" onClick={() => setEnrollModal(null)}>Cancel</button>
                    <button type="submit" className="btn btn-primary">Confirm Registration</button>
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

export default SchoolClasses;
