import React, { useState, useEffect } from 'react';
import './WritePage.css';

const toolGroups = [
  ['B', 'I', 'U', 'S'],
  ['H1', 'H2', 'H3'],
  ['—'],
  ['"', '{ }', '🔗', '🖼'],
  ['—'],
  ['≡', '• List', '1. List'],
];

const suggestions = [
  '"The Hidden Cost of Good Code: Why Technical Debt Is Actually a Feature"',
  '"Beyond Syntax: What Programming Languages Reveal About Cognitive Style"',
  '"In Defense of Complexity: When Simple Solutions Are the Wrong Ones"',
];

export default function WritePage() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [saved, setSaved] = useState(true);
  const [preview, setPreview] = useState(false);
  const [selectedTags, setSelectedTags] = useState(['Technology', 'AI']);
  const availableTags = ['Technology', 'Design', 'Engineering', 'Product', 'AI', 'Career', 'UX/UI', 'Web3'];

  useEffect(() => {
    setSaved(false);
    const t = setTimeout(() => setSaved(true), 1500);
    return () => clearTimeout(t);
  }, [title, body]);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="write-page">
      {/* ── Top Bar ── */}
      <div className="write-topbar">
        <div className="autosave">
          <span className={`autosave-dot${saved ? '' : ' saving'}`} />
          {saved ? 'All changes saved' : 'Saving…'}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn-ghost" onClick={() => setPreview(!preview)}>
            {preview ? 'Edit' : 'Preview'}
          </button>
          <button className="btn-primary">Publish →</button>
        </div>
      </div>

      <div className="write-layout">
        {/* ── Editor Main ── */}
        <div className="editor-main">
          {!preview ? (
            <>
              {/* Toolbar */}
              <div className="editor-toolbar">
                {toolGroups.map((group, gi) =>
                  group.map((t, i) =>
                    t === '—' ? (
                      <div key={`sep-${gi}`} className="toolbar-sep" />
                    ) : (
                      <button key={`${gi}-${i}`} className="toolbar-btn" title={t}>
                        {t}
                      </button>
                    )
                  )
                )}
              </div>

              <input
                className="editor-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Your title here…"
              />
              <div className="editor-meta-row">
                <span className="editor-meta-tag">Tag: {selectedTags.join(', ') || 'None'}</span>
                <span className="editor-meta-sep">·</span>
                <span className="editor-meta-tag">{body.split(' ').filter(Boolean).length} words</span>
              </div>
              <textarea
                className="editor-body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Tell your story…&#10;&#10;Use the toolbar to format, or just type freely. Your writing is auto-saved."
              />
            </>
          ) : (
            /* Preview mode */
            <div className="preview-mode">
              <h1 className="preview-title">{title || 'Untitled'}</h1>
              <div className="prose preview-body">
                {body.split('\n').filter(Boolean).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                {!body && <p style={{ color: 'var(--text-muted)' }}>Nothing to preview yet…</p>}
              </div>
            </div>
          )}
        </div>

        {/* ── Sidebar Panels ── */}
        <aside className="editor-sidebar">
          {/* AI Assist */}
          <div className="editor-panel">
            <div className="panel-title">
              ✦ AI Assist <span className="ai-badge">Beta</span>
            </div>
            <div className="panel-sub">Suggested titles</div>
            {suggestions.map((s, i) => (
              <div
                key={i}
                className="ai-suggest"
                onClick={() => setTitle(s.replace(/^"|"$/g, ''))}
              >
                {s}
              </div>
            ))}
            <button className="btn-primary" style={{ width: '100%', marginTop: 12, fontSize: 13, padding: '10px' }}>
              Improve my content ✦
            </button>
          </div>

          {/* Tags */}
          <div className="editor-panel">
            <div className="panel-title">Tags</div>
            <div className="tags-row" style={{ marginBottom: 0 }}>
              {availableTags.map((t) => (
                <button
                  key={t}
                  className={`tag-pill${selectedTags.includes(t) ? ' active' : ''}`}
                  onClick={() => toggleTag(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Cover Image */}
          <div className="editor-panel">
            <div className="panel-title">Cover Image</div>
            <div className="cover-drop">
              🖼 Drop image or click to upload
            </div>
          </div>

          {/* Publish Settings */}
          <div className="editor-panel">
            <div className="panel-title">Publish Settings</div>
            <div className="setting-row">
              <span className="setting-label">Visibility</span>
              <select className="setting-select">
                <option>Public</option>
                <option>Members only</option>
                <option>Unlisted</option>
              </select>
            </div>
            <div className="setting-row" style={{ marginBottom: 0 }}>
              <span className="setting-label">Allow comments</span>
              <div className="toggle active" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
