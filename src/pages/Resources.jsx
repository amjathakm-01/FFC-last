import './Resources.css';

function Resources() {
  const resources = [
    { icon: '📖', title: 'HTML & CSS Guide', desc: 'Complete reference for building web page structure and styling.', type: 'Documentation', link: '#' },
    { icon: '📘', title: 'JavaScript Handbook', desc: 'From variables to async/await — everything JS in one place.', type: 'E-Book', link: '#' },
    { icon: '🎥', title: 'Python Video Series', desc: '50+ video tutorials covering Python basics to advanced topics.', type: 'Video', link: '#' },
    { icon: '💾', title: 'SQL Cheat Sheet', desc: 'Quick-reference guide for SQL queries, joins, and functions.', type: 'Cheat Sheet', link: '#' },
    { icon: '🧪', title: 'Networking Labs', desc: 'Virtual lab exercises for practicing network configuration.', type: 'Lab Work', link: '#' },
    { icon: '📝', title: 'Past Exam Papers', desc: 'Practice with previous years exam papers and model answers.', type: 'Exams', link: '#' },
    { icon: '🔧', title: 'Dev Tools Setup', desc: 'Step-by-step guide to setting up your development environment.', type: 'Tutorial', link: '#' },
    { icon: '📊', title: 'Data Structures Notes', desc: 'Comprehensive notes on arrays, linked lists, trees, and graphs.', type: 'Notes', link: '#' },
  ];

  const tools = [
    { name: 'VS Code', desc: 'Code Editor', icon: '💻' },
    { name: 'GitHub', desc: 'Version Control', icon: '🐙' },
    { name: 'Figma', desc: 'UI Design', icon: '🎨' },
    { name: 'Postman', desc: 'API Testing', icon: '📮' },
    { name: 'MySQL', desc: 'Database', icon: '🗄️' },
    { name: 'Docker', desc: 'Containers', icon: '🐳' },
  ];

  return (
    <div className="resources-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">📚 Study Materials</span>
          <h1 className="section-title">Learning Resources</h1>
          <p className="section-subtitle">Everything you need to excel in your ICT journey</p>
        </div>
      </section>

      <section className="resources-content" id="resources-list">
        <div className="container">
          <div className="resources-grid">
            {resources.map((r, i) => (
              <a key={i} href={r.link} className="glass-card resource-card" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="resource-top">
                  <span className="resource-icon">{r.icon}</span>
                  <span className="resource-type">{r.type}</span>
                </div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <span className="resource-link">Access Resource →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="tools-section" id="tools">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">🔧 Recommended Tools</span>
            <h2 className="section-title">Essential Tools</h2>
            <p className="section-subtitle">Software and tools we use in our courses</p>
          </div>
          <div className="tools-grid">
            {tools.map((t, i) => (
              <div key={i} className="tool-card">
                <span className="tool-icon">{t.icon}</span>
                <strong>{t.name}</strong>
                <span>{t.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Resources;
