'use client';

import { useState } from 'react';
import styles from './TopicsSection.module.css';

function getPriorityColor(priority) {
  if (priority === 'critical') return { bar: 'var(--gradient-danger)', badge: 'badge-critical', emoji: '🔴' };
  if (priority === 'important') return { bar: 'var(--gradient-gold)', badge: 'badge-important', emoji: '🟡' };
  return { bar: 'var(--gradient-success)', badge: 'badge-review', emoji: '🟢' };
}

function TopicCard({ topic, index }) {
  const [expanded, setExpanded] = useState(false);
  const colors = getPriorityColor(topic.priority);

  return (
    <div
      className={styles.card + ' glass-card'}
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      <div className={styles.cardHeader} onClick={() => setExpanded(!expanded)}>
        <div className={styles.topicMeta}>
          <span className={styles.rankBadge}>#{index + 1}</span>
          <div className={styles.topicInfo}>
            <div className={styles.topicNameRow}>
              <h3 className={styles.topicName}>{topic.name}</h3>
              <span className={`badge ${colors.badge}`}>{colors.emoji} {topic.priority}</span>
            </div>
            <p className={styles.topicReason}>{topic.reason}</p>
          </div>
        </div>

        <div className={styles.scoreBlock}>
          <span className={styles.scoreValue}>{topic.score}</span>
          <span className={styles.scoreLabel}>/ 100</span>
          <button
            className={`${styles.expandBtn} ${expanded ? styles.expandBtnOpen : ''}`}
            aria-label="Toggle subtopics"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6,9 12,15 18,9"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Score Bar */}
      <div className={styles.barWrapper}>
        <div className="score-bar-wrapper">
          <div
            className="score-bar-fill"
            style={{ width: `${topic.score}%`, background: colors.bar }}
          />
        </div>
      </div>

      {/* Subtopics */}
      {expanded && topic.subtopics?.length > 0 && (
        <div className={styles.subtopics}>
          <p className={styles.subtopicsLabel}>Key Subtopics</p>
          <div className={styles.subtopicsList}>
            {topic.subtopics.map((sub, i) => (
              <span key={i} className={styles.subtopicChip}>
                ◆ {sub}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TopicsSection({ topics }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.legend}>
        <span className="badge badge-critical">🔴 Critical (80–100)</span>
        <span className="badge badge-important">🟡 Important (50–79)</span>
        <span className="badge badge-review">🟢 Review (0–49)</span>
      </div>

      <div className={`${styles.topicsList} stagger-children`}>
        {topics.map((topic, i) => (
          <TopicCard key={i} topic={topic} index={i} />
        ))}
      </div>
    </div>
  );
}
