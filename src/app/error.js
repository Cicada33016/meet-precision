'use client';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log unexpected errors for production monitoring
    if (typeof console !== 'undefined' && console.error) {
      console.error('System Exception Caught:', error);
    }
  }, [error]);

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#0A0D0F',
        color: '#F5F2ED',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: "'Inter', -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: '560px',
          width: '100%',
          border: '1px solid #2A2A2A',
          backgroundColor: '#141414',
          padding: '3rem 2.5rem',
          borderRadius: '4px',
          textAlign: 'center',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.25rem 0.75rem',
            borderRadius: '999px',
            backgroundColor: 'rgba(213, 199, 179, 0.1)',
            border: '1px solid rgba(213, 199, 179, 0.25)',
            color: '#D5C7B3',
            fontSize: '0.75rem',
            letterSpacing: '0.15em',
            fontWeight: 600,
            textTransform: 'uppercase',
            marginBottom: '1.5rem',
          }}
        >
          <span>Error 500</span>
          <span>·</span>
          <span>System Exception</span>
        </div>

        <h1
          style={{
            fontSize: '2rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            marginBottom: '1rem',
            color: '#F5F2ED',
          }}
        >
          System Recovery Mode
        </h1>

        <p
          style={{
            fontSize: '0.9375rem',
            lineHeight: 1.6,
            color: '#8A8680',
            marginBottom: '2.5rem',
          }}
        >
          An unexpected interruption occurred during interface rendering. The execution pipeline has
          been paused safely.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => reset()}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: '#D5C7B3',
              color: '#0A0D0F',
              fontWeight: 600,
              fontSize: '0.875rem',
              padding: '0.875rem 1.75rem',
              borderRadius: '2px',
              border: 'none',
              cursor: 'pointer',
              letterSpacing: '0.05em',
            }}
          >
            Re-initialize Pipeline ↻
          </button>

          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: 'transparent',
              color: '#F5F2ED',
              border: '1px solid #2A2A2A',
              fontWeight: 500,
              fontSize: '0.875rem',
              padding: '0.875rem 1.75rem',
              borderRadius: '2px',
              textDecoration: 'none',
              letterSpacing: '0.05em',
            }}
          >
            Return to Overview
          </Link>
        </div>
      </div>
    </div>
  );
}
