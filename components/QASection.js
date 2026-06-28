'use client';

import { useState } from 'react';
import styles from './QASection.module.css';

function QACard({ item, index }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`Q: ${item.question}\n\nA: ${item.answer}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`${styles.card} glass-card ${open ? styles.cardOpen : ''}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <button
        id={`qa-${index}`}
        className={styles.questionRow}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <div className={styles.questionLeft}>
          <div className={styles.qLabel}>Q</div>
          <span className={styles.questionText}>{item.question}</span>
        </div>
        <div className={styles.questionRight}>
          <span className={`badge badge-${item.difficulty}`}>{item.difficulty}</span>
          <svg
            className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}
            width="16" height="16" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2.5"
          >
            <polyline points="6,9 12,15 18,9"/>
          </svg>
        </div>
      </button>

      {open && (
        <div className={styles.answerWrapper}>
          <div className={styles.answerDivider} />
          <div className={styles.answerRow}>
            <div className={styles.aLabel}>A</div>
            <p className={styles.answerText}>{item.answer}</p>
          </div>
          {item.topic && (
            <span className={styles.topicTag}>📌 {item.topic}</span>
          )}
          <button className={styles.copyBtn} onClick={handleCopy}>
            {copied ? (
              <>✓ Copied!</>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                Copy Q&A
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

export default function QASection({ qa }) {
  const [filter, setFilter] = useState('all');
  const [topicFilter, setTopicFilter] = useState('all');

  const topics = ['all', ...new Set(qa.map((q) => q.topic).filter(Boolean))];
  const difficulties = ['all', 'easy', 'medium', 'hard'];

  const filtered = qa.filter((item) => {
    const diffMatch = filter === 'all' || item.difficulty === filter;
    const topicMatch = topicFilter === 'all' || item.topic === topicFilter;
    return diffMatch && topicMatch;
  });

  return (
    <div className={styles.wrapper}>
      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Difficulty:</span>
          {difficulties.map((d) => (
            <button
              key={d}
              id={`filter-diff-${d}`}
              className={`${styles.filterChip} ${filter === d ? styles.filterChipActive : ''}`}
              onClick={() => setFilter(d)}
            >
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>
        {topics.length > 2 && (
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Topic:</span>
            <select
              className={styles.topicSelect}
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
            >
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t === 'all' ? 'All Topics' : t}
                </option>
              ))}
            </select>
          </div>
        )}
        <span className={styles.resultCount}>{filtered.length} questions</span>
      </div>

      {/* Q&A List */}
      <div className={`${styles.list} stagger-children`}>
        {filtered.length === 0 ? (
          <p className={styles.empty}>No questions match this filter.</p>
        ) : (
          filtered.map((item, i) => <QACard key={i} item={item} index={i} />)
        )}
      </div>
    </div>
  );
}
