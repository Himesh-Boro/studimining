'use client';

import { useState, useRef, useCallback } from 'react';
import styles from './SyllabusInput.module.css';

export default function SyllabusInput({ onAnalyze, isLoading }) {
  const [mode, setMode] = useState('text'); // 'text' | 'image'
  const [text, setText] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files[0] || e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return alert('Please upload an image file.');
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === 'text' && !text.trim()) return;
    if (mode === 'image' && !imageFile) return;

    if (mode === 'text') {
      onAnalyze({ text: text.trim() });
    } else {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result.split(',')[1];
        onAnalyze({ imageBase64: base64, mimeType: imageFile.type });
      };
      reader.readAsDataURL(imageFile);
    }
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className={styles.wrapper}>
      {/* Mode Toggle */}
      <div className={styles.modeToggle}>
        <button
          id="mode-text"
          className={`${styles.modeBtn} ${mode === 'text' ? styles.modeActive : ''}`}
          onClick={() => setMode('text')}
          type="button"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10,9 9,9 8,9"/>
          </svg>
          Paste Text
        </button>
        <button
          id="mode-image"
          className={`${styles.modeBtn} ${mode === 'image' ? styles.modeActive : ''}`}
          onClick={() => setMode('image')}
          type="button"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21,15 16,10 5,21"/>
          </svg>
          Upload Image
        </button>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        {mode === 'text' ? (
          <div className={styles.textareaWrapper}>
            <textarea
              id="syllabus-text"
              className={styles.textarea}
              placeholder="Paste your syllabus here... (subjects, topics, chapters, units)"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={10}
              disabled={isLoading}
            />
            <div className={styles.charCount}>{text.length} characters</div>
          </div>
        ) : (
          <div
            className={`${styles.dropzone} ${dragOver ? styles.dropzoneActive : ''} ${imagePreview ? styles.dropzoneHasImage : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleImageDrop}
            onClick={() => !imagePreview && fileInputRef.current?.click()}
          >
            {imagePreview ? (
              <div className={styles.imagePreviewWrapper}>
                <img src={imagePreview} alt="Syllabus preview" className={styles.imagePreview} />
                <button
                  type="button"
                  className={styles.clearImage}
                  onClick={(e) => { e.stopPropagation(); clearImage(); }}
                >
                  ✕ Remove
                </button>
              </div>
            ) : (
              <div className={styles.dropzoneContent}>
                <div className={styles.uploadIcon}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polyline points="16,16 12,12 8,16"/>
                    <line x1="12" y1="12" x2="12" y2="21"/>
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                  </svg>
                </div>
                <p className={styles.dropzoneTitle}>Drop your syllabus image here</p>
                <p className={styles.dropzoneSubtitle}>or click to browse — PNG, JPG, WebP supported</p>
              </div>
            )}
            <input
              ref={fileInputRef}
              id="syllabus-image"
              type="file"
              accept="image/*"
              className={styles.hiddenInput}
              onChange={handleImageDrop}
              disabled={isLoading}
            />
          </div>
        )}

        <button
          id="analyze-btn"
          type="submit"
          className={`btn-primary ${styles.analyzeBtn}`}
          disabled={isLoading || (mode === 'text' ? !text.trim() : !imageFile)}
        >
          {isLoading ? (
            <>
              <span className={styles.spinner} />
              Analyzing...
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35"/>
                <path d="M11 8v6M8 11h6" strokeLinecap="round"/>
              </svg>
              Analyze Syllabus
            </>
          )}
        </button>
      </form>
    </div>
  );
}
