import React from 'react';

const Blog = () => {
  const posts = [
    { title: "The Future of Digital Serenity", date: "Oct 12, 2024", excerpt: "Exploring how technology can bring peace and efficiency to your daily workflow." },
    { title: "Design Principles for 2025", date: "Nov 05, 2024", excerpt: "A look into the upcoming trends that merge tradition with modern aesthetics." },
    { title: "Maximizing Productivity", date: "Dec 15, 2024", excerpt: "Tips and tricks to get the most out of your Serenity Innovations dashboard." }
  ];

  return (
    <section id="blog" className="blog-section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title text-center">Latest Insights</h2>
        <div className="features-grid"> {/* Reusing grid for simplicity */}
          {posts.map((post, i) => (
            <div key={i} className="feature-card">
              <span style={{ fontSize: '0.875rem', color: 'var(--color-accent-secondary)', fontWeight: 600 }}>{post.date}</span>
              <h4 className="feature-title" style={{ marginTop: '8px' }}>{post.title}</h4>
              <p className="feature-text">{post.excerpt}</p>
              <a href="#" style={{ display: 'inline-block', marginTop: '16px', color: 'var(--color-accent-primary)', fontWeight: 600 }}>Read More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
