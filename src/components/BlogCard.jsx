import React, { useState } from 'react';
import './BlogCard.css';

export default function BlogCard({ post, onClick }) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(post.bookmarked);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = (e) => {
    e.stopPropagation();
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const handleBookmark = (e) => {
    e.stopPropagation();
    setBookmarked(!bookmarked);
  };

  return (
    <div
      className={`blog-card${post.featured ? ' blog-card-featured' : ''}`}
      onClick={onClick}
    >
      <div className="card-header">
        <div className="card-author-row">
          <div className={`avatar ${post.avClass}`}>{post.initials}</div>
          <div>
            <div className="author-name">{post.author}</div>
            <div className="post-date">{post.date} · {post.readTime} read</div>
          </div>
        </div>
        <span className={`card-cat ${post.catClass}`}>{post.cat}</span>
      </div>

      <div className="card-title">{post.title}</div>
      <div className="card-excerpt">{post.excerpt}</div>

      <div className="card-footer">
        <div className="card-stats">
          <button
            className={`stat-btn${liked ? ' liked' : ''}`}
            onClick={handleLike}
          >
            {liked ? '❤️' : '🤍'} {likes.toLocaleString()}
          </button>
          <button className="stat-btn" onClick={(e) => e.stopPropagation()}>
            💬 {post.comments}
          </button>
        </div>
        <button
          className={`bookmark-btn${bookmarked ? ' saved' : ''}`}
          onClick={handleBookmark}
        >
          {bookmarked ? '🔖' : '🏷️'}
        </button>
      </div>
    </div>
  );
}
