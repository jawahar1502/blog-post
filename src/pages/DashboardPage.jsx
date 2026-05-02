import React, { useState } from 'react';
import BlogCard from '../components/BlogCard';
import { posts, notifications } from '../data/posts';
import './DashboardPage.css';

const TABS = ['My Posts', 'Saved', 'Activity'];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('My Posts');
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState('Full-stack developer & writer. Building things at the intersection of design and engineering.');

  const savedPosts = posts.filter((p) => p.bookmarked || p.id === 2 || p.id === 5);

  return (
    <div className="section dashboard-section">
      <div className="dashboard-grid">
        {/* ── Profile Card ── */}
        <aside>
          <div className="profile-card">
            <div className="profile-avatar-wrap">
              <div className="profile-avatar">YO</div>
              <div className="profile-badge-dot" />
            </div>
            <div className="profile-name">Your Name</div>

            {editing ? (
              <textarea
                className="bio-edit"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
              />
            ) : (
              <div className="profile-bio">{bio}</div>
            )}

            <div className="profile-stats">
              <div className="pstat">
                <div className="pstat-num">24</div>
                <div className="pstat-label">Posts</div>
              </div>
              <div className="pstat">
                <div className="pstat-num">4.2K</div>
                <div className="pstat-label">Followers</div>
              </div>
              <div className="pstat">
                <div className="pstat-num">89K</div>
                <div className="pstat-label">Views</div>
              </div>
            </div>

            <button
              className="profile-edit-btn"
              onClick={() => setEditing(!editing)}
            >
              {editing ? '✓ Save Profile' : '✏ Edit Profile'}
            </button>

            {/* Social links placeholder */}
            <div className="profile-links">
              <a className="profile-link" href="#top">🌐 yoursite.com</a>
              <a className="profile-link" href="#top">𝕏 @yourhandle</a>
            </div>
          </div>
        </aside>

        {/* ── Main ── */}
        <div>
          <div className="tabs">
            {TABS.map((t) => (
              <button
                key={t}
                className={`tab-btn${activeTab === t ? ' active' : ''}`}
                onClick={() => setActiveTab(t)}
              >
                {t}
              </button>
            ))}
          </div>

          {activeTab === 'My Posts' && (
            <>
              <div className="posts-summary">
                {posts.length} posts · {posts.reduce((a, p) => a + p.likes, 0).toLocaleString()} total likes
              </div>
              {posts.map((p) => (
                <BlogCard key={p.id} post={p} onClick={() => {}} />
              ))}
            </>
          )}

          {activeTab === 'Saved' && (
            <>
              <div className="posts-summary">{savedPosts.length} saved posts</div>
              {savedPosts.map((p) => (
                <BlogCard key={p.id} post={p} onClick={() => {}} />
              ))}
            </>
          )}

          {activeTab === 'Activity' && (
            <div className="activity-list">
              {notifications.map((n, i) => (
                <div key={i} className={`notif-item${n.unread ? ' unread' : ''}`}>
                  <div className="notif-icon" style={{ background: n.bg }}>{n.icon}</div>
                  <div className="notif-content">
                    <div className="notif-text">
                      <strong>{n.text[0]}</strong>{n.text[1]}
                    </div>
                    <div className="notif-time">{n.time}</div>
                  </div>
                  {n.unread && <div className="notif-unread-dot" />}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
