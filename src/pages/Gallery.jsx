import { useState } from 'react';
import './Gallery.css';

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Classroom', 'Events', 'Labs', 'Activities'];

  const galleryItems = [
    { id: 1, title: 'Web Development Lab', category: 'Labs', emoji: '💻', color: '#06b6d4' },
    { id: 2, title: 'Annual Tech Fest 2025', category: 'Events', emoji: '🎉', color: '#d946ef' },
    { id: 3, title: 'Python Workshop', category: 'Classroom', emoji: '🐍', color: '#10b981' },
    { id: 4, title: 'Networking Lab Setup', category: 'Labs', emoji: '🌐', color: '#3b82f6' },
    { id: 5, title: 'Hackathon Winners', category: 'Events', emoji: '🏆', color: '#f59e0b' },
    { id: 6, title: 'Coding Competition', category: 'Activities', emoji: '⌨️', color: '#8b5cf6' },
    { id: 7, title: 'Database Design Class', category: 'Classroom', emoji: '🗄️', color: '#06b6d4' },
    { id: 8, title: 'Tech Talk Series', category: 'Events', emoji: '🎤', color: '#ef4444' },
    { id: 9, title: 'Robotics Club', category: 'Activities', emoji: '🤖', color: '#10b981' },
    { id: 10, title: 'Cloud Computing Lab', category: 'Labs', emoji: '☁️', color: '#3b82f6' },
    { id: 11, title: 'Group Project Work', category: 'Activities', emoji: '👥', color: '#d946ef' },
    { id: 12, title: 'AI/ML Workshop', category: 'Classroom', emoji: '🧠', color: '#8b5cf6' },
  ];

  const filtered = activeFilter === 'All' ? galleryItems : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div className="gallery-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">📸 Gallery</span>
          <h1 className="section-title">Campus Life</h1>
          <p className="section-subtitle">A glimpse into our vibrant learning environment</p>
        </div>
      </section>

      <section className="gallery-content" id="gallery-grid">
        <div className="container">
          <div className="gallery-filters">
            {filters.map((f) => (
              <button
                key={f}
                className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filtered.map((item) => (
              <div key={item.id} className="gallery-card" style={{ '--card-color': item.color }}>
                <div className="gallery-visual">
                  <span className="gallery-emoji">{item.emoji}</span>
                </div>
                <div className="gallery-info">
                  <h3>{item.title}</h3>
                  <span className="gallery-category">{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Gallery;
