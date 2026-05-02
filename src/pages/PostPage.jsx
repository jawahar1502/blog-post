import React, { useState } from 'react';
import { posts, commentData } from '../data/posts';
import './PostPage.css';

export default function PostPage({ setPage }) {
  const post = posts[0];
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [likes, setLikes] = useState(847);
  const [commentText, setCommentText] = useState('');
  const [localComments, setLocalComments] = useState(commentData);

  const handleComment = () => {
    if (!commentText.trim()) return;
    setLocalComments([
      {
        name: 'You',
        initials: 'YO',
        avClass: 'av-amber',
        time: 'Just now',
        text: commentText,
        likes: 0,
      },
      ...localComments,
    ]);
    setCommentText('');
  };

  return (
    <div className="post-page">
      {/* Back button */}
      <button className="post-back" onClick={() => setPage('feed')}>
        ← Back to Feed
      </button>

      {/* Hero */}
      <div className="post-hero">
        <div className="post-hero-bg" />
        <div className="post-hero-overlay" />
        <div className="post-hero-content">
          <div className="post-cat">
            <span className={`card-cat ${post.catClass}`}>{post.cat}</span>
          </div>
          <h1 className="post-title">{post.title}</h1>
          <div className="post-hero-meta">
            <div className={`avatar ${post.avClass}`}>{post.initials}</div>
            <div>
              <div className="author-name">{post.author}</div>
              <div className="post-date">{post.date} · {post.readTime} read · {likes.toLocaleString()} likes</div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="post-layout">
        {/* Floating action sidebar */}
        <div className="post-actions-float">
          <button
            className={`action-btn${liked ? ' liked' : ''}`}
            onClick={() => { setLiked(!liked); setLikes(liked ? likes - 1 : likes + 1); }}
            title="Like"
          >
            {liked ? '❤️' : '🤍'}
            <span className="action-count">{likes > 999 ? (Math.floor(likes / 100) / 10) + 'K' : likes}</span>
          </button>
          <button className="action-btn" title="Comment">
            💬<span className="action-count">{localComments.length}</span>
          </button>
          <button
            className={`action-btn${bookmarked ? ' saved' : ''}`}
            onClick={() => setBookmarked(!bookmarked)}
            title="Bookmark"
          >
            {bookmarked ? '🔖' : '🏷️'}
          </button>
          <button className="action-btn" title="Share">↗️</button>
        </div>

        {/* Article */}
        <div className="post-content">
          <div className="prose">
            <p>
              The alarm went off at 6:15 AM and, before I'd even had my coffee, I'd already asked an AI
              to draft three alternative headlines for this piece. Not because I couldn't write them myself
              — I've been writing for fifteen years — but because having options <em>immediately</em> changes
              the creative process in ways we're only beginning to understand.
            </p>

            <h2>The Shift in Creative Labor</h2>
            <p>
              Writing has always involved invisible labor: the thinking that happens before words appear on
              the page. Traditionally, that labor was inaccessible to the reader and often opaque even to
              the writer. What AI writing tools are doing — imperfectly, messily, but undeniably — is making
              that invisible labor visible and shareable.
            </p>

            <blockquote>
              "We are not witnessing the automation of writing. We are witnessing the automation of certain
              forms of cognitive scaffolding that used to precede writing."
            </blockquote>

            <h3>When the Blank Page Isn't Blank</h3>
            <p>
              The single most transformative thing about AI writing assistants isn't that they write for you.
              It's that they ensure you never start from nothing. Every writer knows the weight of the blank
              page — that void that is somehow both empty and oppressive. AI breaks that void in a specific,
              interesting way: by being wrong in a direction you can push against.
            </p>
            <p>
              This turns out to be extraordinarily generative. Reacting to bad output is cognitively cheaper
              than producing good output from scratch. The first draft problem — long the central challenge
              of writing — has been meaningfully reduced, if not solved. The second draft problem, however,
              remains entirely human.
            </p>

            <h2>Voice Preservation in the Age of Autocomplete</h2>
            <p>
              The most serious risk isn't plagiarism or factual error — it's homogenization. When everyone
              uses the same tools trained on the same data, the statistical center of gravity of all writing
              shifts. Individual voice, which takes years to develop, can erode in weeks if a writer isn't
              deliberate about resisting the AI's gravitational pull toward the median.
            </p>
            <p>
              The writers I've seen thrive with AI assistance share a common trait: they use the tool
              adversarially. They ask it for a draft, then actively hunt for every place where it sounds
              like an AI and replace that with something only they would say. The AI becomes a foil, not
              a ghostwriter.
            </p>
          </div>

          {/* Author card */}
          <div className="author-bio-card">
            <div className={`avatar ${post.avClass}`} style={{ width: 56, height: 56, fontSize: 18 }}>
              {post.initials}
            </div>
            <div className="author-bio-info">
              <div className="author-bio-name">{post.author}</div>
              <div className="author-bio-desc">
                Staff writer at Luminary. Covers AI, cognition, and the future of knowledge work.
                Previously at Wired and The Atlantic.
              </div>
              <button className="btn-primary" style={{ marginTop: 12, fontSize: 13, padding: '7px 18px' }}>
                Follow
              </button>
            </div>
          </div>

          {/* Comments */}
          <div className="comments-section">
            <div className="comments-heading">
              Responses ({localComments.length})
            </div>

            <div className="comment-input-row">
              <div className="avatar av-amber" style={{ width: 36, height: 36, fontSize: 12, flexShrink: 0 }}>
                YO
              </div>
              <div style={{ flex: 1 }}>
                <textarea
                  className="comment-input"
                  placeholder="Share your thoughts…"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                  <button
                    className="btn-primary"
                    style={{ fontSize: 13, padding: '7px 18px' }}
                    onClick={handleComment}
                  >
                    Respond
                  </button>
                </div>
              </div>
            </div>

            {localComments.map((c, i) => (
              <div key={i} className="comment">
                <div className={`avatar ${c.avClass}`} style={{ width: 36, height: 36, fontSize: 12, flexShrink: 0 }}>
                  {c.initials}
                </div>
                <div className="comment-body">
                  <div className="comment-header">
                    <span className="comment-name">{c.name}</span>
                    <span className="comment-time">{c.time}</span>
                  </div>
                  <div className="comment-text">{c.text}</div>
                  <div className="comment-actions">
                    <button className="comment-action">❤️ {c.likes}</button>
                    <button className="comment-action">↩ Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
