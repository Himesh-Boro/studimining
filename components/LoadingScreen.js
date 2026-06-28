'use client';

import styles from './LoadingScreen.module.css';

const steps = [
  { icon: '🔍', label: 'Reading your syllabus' },
  { icon: '🧠', label: 'Identifying key topics' },
  { icon: '📊', label: 'Scoring exam importance' },
  { icon: '✍️', label: 'Generating Q&A pairs' },
  { icon: '🃏', label: 'Creating flashcards' },
];

export default function LoadingScreen() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card + ' glass-card'}>
        {/* Animated Brain Icon */}
        <div className={styles.iconWrapper}>
          <div className={styles.orbitRing} />
          <div className={styles.orbitRing2} />
          <div className={styles.iconCenter}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                stroke="url(#loadGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 17L12 22L22 17"
                stroke="url(#loadGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 12L12 17L22 12"
                stroke="url(#loadGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="loadGrad" x1="2" y1="2" x2="22" y2="22">
                  <stop stopColor="#7c6dff" />
                  <stop offset="1" stopColor="#00d4ff" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        <h2 className={styles.title}>StudiMining AI is working…</h2>
        <p className={styles.subtitle}>Extracting insights from your syllabus</p>

        {/* Progress Steps */}
        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div key={i} className={styles.step} style={{ animationDelay: `${i * 0.8}s` }}>
              <span className={styles.stepIcon}>{step.icon}</span>
              <span className={styles.stepLabel}>{step.label}</span>
              <span className={styles.stepDots}>
                <span style={{ animationDelay: '0s' }} />
                <span style={{ animationDelay: '0.2s' }} />
                <span style={{ animationDelay: '0.4s' }} />
              </span>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className={styles.progressBar}>
          <div className={styles.progressFill} />
        </div>
        <p className={styles.progressText}>This usually takes 10–20 seconds</p>
      </div>
    </div>
  );
}
