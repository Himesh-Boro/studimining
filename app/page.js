'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import SyllabusInput from '@/components/SyllabusInput';
import LoadingScreen from '@/components/LoadingScreen';
import ResultsTabs from '@/components/ResultsTabs';
import TopicsSection from '@/components/TopicsSection';
import QASection from '@/components/QASection';
import FlashcardSection from '@/components/FlashcardSection';
import styles from './page.module.css';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('topics');

  const handleAnalyze = async (payload) => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || 'Something went wrong.');
      }

      setData(json);
      setActiveTab('topics');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setData(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <>
      {/* Animated background */}
      <div className="bg-mesh">
        <div className="bg-blob bg-blob-1" />
        <div className="bg-blob bg-blob-2" />
        <div className="bg-blob bg-blob-3" />
      </div>

      <div className={styles.pageWrapper}>
        <Header />

        <main className={styles.main}>
          <div className="container">

            {/* ── Hero Section ── */}
            {!data && !isLoading && (
              <section className={styles.hero}>
                <div className={styles.heroBadge}>
                  <span className={styles.heroBadgeDot} />
                  AI-Powered Study Intelligence
                </div>
                <h1 className={styles.heroTitle}>
                  Turn your syllabus into
                  <span className={styles.heroGradient}> exam superpowers</span>
                </h1>
                <p className={styles.heroSubtitle}>
                  Paste your syllabus or upload a photo. StudiMining AI extracts high-scoring topics,
                  generates important Q&amp;A, and builds smart flashcards — in seconds.
                </p>

                {/* Feature Pills */}
                <div className={styles.featurePills}>
                  {[
                    { icon: '🏆', label: 'High-Score Topics' },
                    { icon: '📝', label: 'Smart Q&A' },
                    { icon: '🃏', label: 'Flashcards' },
                    { icon: '📷', label: 'Image Upload' },
                  ].map((f) => (
                    <div key={f.label} className={styles.pill}>
                      <span>{f.icon}</span>
                      <span>{f.label}</span>
                    </div>
                  ))}
                </div>

                {/* Input Card */}
                <div className={`${styles.inputCard} glass-card`}>
                  {error && (
                    <div className={styles.errorBanner}>
                      <span>⚠️</span>
                      <span>{error}</span>
                    </div>
                  )}
                  <SyllabusInput onAnalyze={handleAnalyze} isLoading={isLoading} />
                </div>

                {/* API Key Notice */}
                <div className={styles.apiNotice}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  Requires a free Gemini API key in <code>.env.local</code> as <code>GEMINI_API_KEY</code>
                </div>
              </section>
            )}

            {/* ── Loading ── */}
            {isLoading && <LoadingScreen />}

            {/* ── Results ── */}
            {data && !isLoading && (
              <section className={styles.results}>
                {/* Summary Bar */}
                <div className={`${styles.summaryBar} glass-card`}>
                  <div className={styles.summaryContent}>
                    <div className={styles.summaryIcon}>✦</div>
                    <div>
                      <p className={styles.summaryLabel}>Syllabus Summary</p>
                      <p className={styles.summaryText}>{data.summary}</p>
                    </div>
                  </div>
                  <button id="new-analysis" className="btn-ghost" onClick={handleReset}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="1,4 1,10 7,10"/>
                      <path d="M3.51 15a9 9 0 1 0 .49-5"/>
                    </svg>
                    New Analysis
                  </button>
                </div>

                {/* Tabs */}
                <ResultsTabs
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                  counts={{
                    topics: data.topics?.length ?? 0,
                    qa: data.qa?.length ?? 0,
                    flashcards: data.flashcards?.length ?? 0,
                  }}
                />

                {/* Tab Content */}
                <div className={styles.tabContent}>
                  {activeTab === 'topics' && data.topics && (
                    <TopicsSection topics={data.topics} />
                  )}
                  {activeTab === 'qa' && data.qa && (
                    <QASection qa={data.qa} />
                  )}
                  {activeTab === 'flashcards' && data.flashcards && (
                    <FlashcardSection flashcards={data.flashcards} />
                  )}
                </div>
              </section>
            )}
          </div>
        </main>

        <footer className={styles.footer}>
          <p>
            Built with ✦ by <span className={styles.footerBrand}>StudiMining</span> — Powered by Google Gemini AI
          </p>
        </footer>
      </div>
    </>
  );
}
