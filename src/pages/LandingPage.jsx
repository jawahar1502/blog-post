import React from 'react';
import BlogCard from '../components/BlogCard';
import { posts } from '../data/posts';
import './LandingPage.css';

const miniPosts = [
  { cat: 'AI',     catClass: 'c-purple', title: 'The Future of Human-AI Collaboration', initials: 'EV', avClass: 'av-purple', author: 'Elena V.' },
  { cat: 'Design', catClass: 'c-blue',   title: 'Glassmorphism: Style or Substance?',   initials: 'MC', avClass: 'av-blue',   author: 'Marcus C.' },
  { cat: 'Web3',   catClass: 'c-cyan',   title: 'NFTs in the Creator Economy',           initials: 'DK', avClass: 'av-cyan',   author: 'David K.' },
];

export default function LandingPage({ setPage }) {
  return (
    <div className="landing">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg-glow left" />
        <div className="hero-bg-glow right" />
        <div className="hero-grid" />

        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            New Platform Launch — Read More
          </div>

          <h1 className="hero-h1">
            Where Ideas<br />
            <span className="gradient-text">Come Alive</span>
          </h1>

          <p className="hero-desc">
            A premium publishing platform for thinkers, creators, and builders.
            Write beautifully. Reach the right people. Build your audience.
          </p>

          <div className="hero-cta">
            <button className="btn-hero btn-hero-primary" onClick={() => setPage('auth')}>
              Start Writing Free
            </button>
            <button className="btn-hero btn-hero-secondary" onClick={() => setPage('feed')}>
              Explore Stories
            </button>
          </div>
        </div>

        {/* 3-D floating cards */}
        <div className="hero-cards">
          {miniPosts.map((p, i) => (
            <div key={i} className={`hero-card-float float-${i + 1}`}>
              <span className={`mini-card-cat ${p.catClass}`}>{p.cat}</span>
              <div className="mini-card-title">{p.title}</div>
              <div className="mini-card-meta">
                <div className={`avatar ${p.avClass}`} style={{ width: 24, height: 24, fontSize: 10 }}>
                  {p.initials}
                </div>
                <span className="mini-author">{p.author}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ── TRENDING ── */}
      <section className="section">
        <div className="section-label">Trending Now</div>
        <div className="section-title">
          Stories that are <span>moving minds</span>
        </div>
        <div className="trending-grid">
          {posts.map((p) => (
            <BlogCard key={p.id} post={p} onClick={() => setPage('post')} />
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <div className="cta-inner">
          <div className="section-label">Join Luminary</div>
          <h2 className="cta-title">
            Your ideas deserve a<br />
            <span className="gradient-text">better home</span>
          </h2>
          <p className="cta-desc">
            Join 50,000+ writers who publish on Luminary. Advanced analytics,
            AI-powered tools, and a community that cares about quality.
          </p>
          <button className="btn-hero btn-hero-primary" onClick={() => setPage('auth')}>
            Create Your Account
          </button>
        </div>
      </section>
    </div>
  );
}
