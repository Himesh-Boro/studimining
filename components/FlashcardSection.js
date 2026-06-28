'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './FlashcardSection.module.css';

export default function FlashcardSection({ flashcards }) {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [learned, setLearned] = useState(new Set());
  const [filter, setFilter] = useState('all'); // 'all' | 'unlearned'

  const visibleCards = filter === 'learned'
    ? flashcards.filter((_, i) => learned.has(i))
    : filter === 'unlearned'
    ? flashcards.filter((_, i) => !learned.has(i))
    : flashcards;

  const visibleIndices = flashcards.reduce((acc, _, i) => {
    if (filter === 'all' || (filter === 'learned' && learned.has(i)) || (filter === 'unlearned' && !learned.has(i))) {
      acc.push(i);
    }
    return acc;
  }, []);

  const currentGlobalIndex = visibleIndices[current] ?? null;
  const card = currentGlobalIndex !== null ? flashcards[currentGlobalIndex] : null;

  const goNext = useCallback(() => {
    setFlipped(false);
    setTimeout(() => setCurrent((c) => Math.min(c + 1, visibleIndices.length - 1)), 150);
  }, [visibleIndices.length]);

  const goPrev = useCallback(() => {
    setFlipped(false);
    setTimeout(() => setCurrent((c) => Math.max(c - 1, 0)), 150);
  }, []);

  const toggleLearned = () => {
    if (currentGlobalIndex === null) return;
    setLearned((prev) => {
      const next = new Set(prev);
      if (next.has(currentGlobalIndex)) next.delete(currentGlobalIndex);
      else next.add(currentGlobalIndex);
      return next;
    });
  };

  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === ' ') { e.preventDefault(); setFlipped((f) => !f); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goNext, goPrev]);

  // Reset current when filter changes
  useEffect(() => { setCurrent(0); setFlipped(false); }, [filter]);

  const isLearned = currentGlobalIndex !== null && learned.has(currentGlobalIndex);
  const progress = visibleIndices.length > 0 ? ((current + 1) / visibleIndices.length) * 100 : 0;

  return (
    <div className={styles.wrapper}>
      {/* Header Stats */}
      <div className={styles.statsRow}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{flashcards.length}</span>
          <span className={styles.statLabel}>Total Cards</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue} style={{ color: 'var(--accent-green)' }}>{learned.size}</span>
          <span className={styles.statLabel}>Learned</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue} style={{ color: 'var(--accent-orange)' }}>{flashcards.length - learned.size}</span>
          <span className={styles.statLabel}>Remaining</span>
        </div>
        <div className={styles.filterBtns}>
          {['all', 'unlearned', 'learned'].map((f) => (
            <button
              key={f}
              id={`fc-filter-${f}`}
              className={`${styles.filterBtn} ${filter === f ? styles.filterBtnActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className={styles.progressRow}>
        <span className={styles.progressLabel}>Card {current + 1} of {visibleIndices.length}</span>
        <div className={styles.progressBarOuter}>
          <div className={styles.progressBarFill} style={{ width: `${progress}%` }} />
        </div>
        <span className={styles.progressPct}>{Math.round(progress)}%</span>
      </div>

      {/* Hint */}
      <p className={styles.hint}>Click card or press <kbd>Space</kbd> to flip &nbsp;·&nbsp; <kbd>←</kbd> <kbd>→</kbd> to navigate</p>

      {/* Flip Card */}
      {card ? (
        <div className="flip-card-scene">
          <div
            id={`flashcard-${current}`}
            className={`flip-card ${flipped ? 'flipped' : ''}`}
            onClick={() => setFlipped((f) => !f)}
          >
            {/* Front */}
            <div className="flip-card-face flip-card-front">
              <div className={styles.cardLabel}>Question</div>
              <p className={styles.cardText}>{card.front}</p>
              {card.topic && <span className={styles.cardTopic}>📌 {card.topic}</span>}
              <div className={styles.tapHint}>Tap to reveal answer</div>
            </div>

            {/* Back */}
            <div className="flip-card-face flip-card-back">
              <div className={`${styles.cardLabel} ${styles.cardLabelAnswer}`}>Answer</div>
              <p className={styles.cardText}>{card.back}</p>
              <div className={styles.tapHint}>Tap to flip back</div>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p>No cards in this filter. Try switching to "All".</p>
        </div>
      )}

      {/* Controls */}
      <div className={styles.controls}>
        <button
          id="fc-prev"
          className={`btn-ghost ${styles.navBtn}`}
          onClick={goPrev}
          disabled={current === 0}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15,18 9,12 15,6"/>
          </svg>
          Prev
        </button>

        <button
          id="fc-learned"
          className={`${styles.learnedBtn} ${isLearned ? styles.learnedBtnActive : ''}`}
          onClick={toggleLearned}
        >
          {isLearned ? (
            <>✓ Learned</>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22,4 12,14.01 9,11.01"/>
              </svg>
              Mark Learned
            </>
          )}
        </button>

        <button
          id="fc-next"
          className={`btn-ghost ${styles.navBtn}`}
          onClick={goNext}
          disabled={current >= visibleIndices.length - 1}
        >
          Next
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9,18 15,12 9,6"/>
          </svg>
        </button>
      </div>

      {/* Thumbnail strip */}
      <div className={styles.thumbnailStrip}>
        {visibleIndices.map((gi, i) => (
          <button
            key={i}
            className={`${styles.thumbnail} ${i === current ? styles.thumbnailActive : ''} ${learned.has(gi) ? styles.thumbnailLearned : ''}`}
            onClick={() => { setFlipped(false); setCurrent(i); }}
            aria-label={`Card ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
