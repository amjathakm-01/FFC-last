import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = {
      ...formData,
      date: new Date().toLocaleDateString(),
    };
    const existing = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    existing.push(msg);
    localStorage.setItem('contactMessages', JSON.stringify(existing));
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">📬 Get in Touch</span>
          <h1 className="section-title">Contact Us</h1>
          <p className="section-subtitle">Have questions? We'd love to hear from you</p>
        </div>
      </section>

      <section className="contact-content" id="contact-form-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Let's Connect</h2>
              <p>Whether you have a question about courses, enrollment, or anything else, our team is ready to answer all your questions.</p>
              <div className="info-cards">
                <div className="glass-card info-card">
                  <span>📍</span>
                  <div><h4>Visit Us</h4><p>123 Tech Street, Digital City, DC 10001</p></div>
                </div>
                <div className="glass-card info-card">
                  <span>📧</span>
                  <div><h4>Email Us</h4><p>info@ictacademy.edu</p></div>
                </div>
                <div className="glass-card info-card">
                  <span>📞</span>
                  <div><h4>Call Us</h4><p>+1 (555) 123-4567</p></div>
                </div>
                <div className="glass-card info-card">
                  <span>⏰</span>
                  <div><h4>Office Hours</h4><p>Mon - Fri: 9:00 AM - 5:00 PM</p></div>
                </div>
              </div>
            </div>

            <form className="glass-card contact-form" onSubmit={handleSubmit} id="contact-form">
              {submitted && <div className="success-msg">✅ Message sent successfully!</div>}
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="Your name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="your@email.com" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" placeholder="What's this about?" required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Your message..." required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}></textarea>
              </div>
              <button type="submit" className="btn btn-primary" id="contact-submit-btn" style={{ width: '100%', justifyContent: 'center' }}>
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
