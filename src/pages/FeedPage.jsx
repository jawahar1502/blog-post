import React, { useState } from 'react';
import BlogCard from '../components/BlogCard';
import { posts, trending, suggestedAuthors, tags } from '../data/posts';
import './FeedPage.css';

export default function FeedPage({ setPage }) {
  const [activeTag, setActiveTag] = useState('All');
  const [followState, setFollowState] = useState({});
  const [searchVal, setSearchVal] = useState('');

  const filtered = posts.filter((p) => {
    const matchTag = activeTag === 'All' || p.cat === activeTag;
    const matchSearch =
      searchVal === '' ||
      p.title.toLowerCase().includes(searchVal.toLowerCase()) ||
      p.author.toLowerCase().includes(searchVal.toLowerCase());
    return matchTag && matchSearch;
  });

  return (
    <div className="section feed-section">
      <div className="feed-layout">
        {/* ── MAIN COLUMN ── */}
        <div className="feed-main">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search stories, authors, topics…"
            />
            {searchVal && (
              <button className="search-clear" onClick={() => setSearchVal('')}>✕</button>
            )}
          </div>

          <div className="tags-row">
            {tags.map((t) => (
              <button
                key={t}
                className={`tag-pill${activeTag === t ? ' active' : ''}`}
                onClick={() => setActiveTag(t)}
              >
                {t}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <div className="empty-title">No stories found</div>
              <div className="empty-sub">Try a different search or tag</div>
            </div>
          ) : (
            filtered.map((p) => (
              <BlogCard key={p.id} post={p} onClick={() => setPage('post')} />
            ))
          )}
        </div>

        {/* ── SIDEBAR ── */}
        <aside className="feed-sidebar">
          {/* Trending Topics */}
          <div className="sidebar-section">
            <div className="sidebar-title">Trending Topics</div>
            {trending.map((t, i) => (
              <div key={i} className="trending-item">
                <span className="trending-num">0{i + 1}</span>
                <div>
                  <div className="trending-title">{t.title}</div>
                  <div className="trending-meta">{t.author} · {t.reads}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Suggested Authors */}
          <div className="sidebar-section">
            <div className="sidebar-title">Suggested Authors</div>
            {suggestedAuthors.map((a, i) => (
              <div key={i} className="author-card">
                <div className="author-info">
                  <div className={`avatar ${a.avClass}`}>{a.initials}</div>
                  <div>
                    <div className="author-name">{a.name}</div>
                    <div className="author-handle">{a.followers} followers</div>
                  </div>
                </div>
                <button
                  className={`follow-btn${followState[i] ? ' following' : ''}`}
                  onClick={() => setFollowState((s) => ({ ...s, [i]: !s[i] }))}
                >
                  {followState[i] ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
          </div>

          {/* Topics to explore */}
          <div className="sidebar-section">
            <div className="sidebar-title">Explore Topics</div>
            <div className="tags-row" style={{ marginBottom: 0 }}>
              {['Technology', 'Design', 'Engineering', 'Product', 'AI', 'Career'].map((t) => (
                <button key={t} className="tag-pill" onClick={() => setActiveTag(t)}>{t}</button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
