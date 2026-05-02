import React, { useState } from 'react';
import { notifications } from '../data/posts';
import './NotificationsPage.css';

export default function NotificationsPage() {
  const [items, setItems] = useState(notifications);

  const markAllRead = () =>
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));

  const unreadCount = items.filter((n) => n.unread).length;

  return (
    <div className="section notif-section">
      <div className="notif-page-header">
        <div>
          <h2 className="notif-title">Notifications</h2>
          {unreadCount > 0 && (
            <span className="notif-badge">{unreadCount} new</span>
          )}
        </div>
        <button className="btn-ghost" onClick={markAllRead}>
          Mark all as read
        </button>
      </div>

      <div className="notif-list">
        {items.map((n, i) => (
          <div
            key={i}
            className={`notif-card${n.unread ? ' unread' : ''}`}
            onClick={() =>
              setItems((prev) =>
                prev.map((item, idx) =>
                  idx === i ? { ...item, unread: false } : item
                )
              )
            }
          >
            <div className="notif-icon-wrap" style={{ background: n.bg }}>
              {n.icon}
            </div>
            <div className="notif-body">
              <div className="notif-text">
                <strong>{n.text[0]}</strong>
                {n.text[1]}
              </div>
              <div className="notif-time">{n.time}</div>
            </div>
            {n.unread && <div className="unread-indicator" />}
          </div>
        ))}
      </div>
    </div>
  );
}
