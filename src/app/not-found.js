import Link from 'next/link';

export const metadata = {
  title: '404 - Specification Not Found | Meet Precision Engineering',
  description: 'The requested engineering component or specification could not be located.',
};

export default function NotFound() {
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
          <span>Error 404</span>
          <span>·</span>
          <span>Route Exception</span>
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
          Specification Not Located
        </h1>

        <p
          style={{
            fontSize: '0.9375rem',
            lineHeight: 1.6,
            color: '#8A8680',
            marginBottom: '2.5rem',
          }}
        >
          The requested coordinate or document does not exist within our active manufacturing
          specifications catalog.
        </p>

        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: '#D5C7B3',
            color: '#0A0D0F',
            fontWeight: 600,
            fontSize: '0.875rem',
            padding: '0.875rem 1.75rem',
            borderRadius: '2px',
            textDecoration: 'none',
            letterSpacing: '0.05em',
            transition: 'background-color 0.2s ease',
          }}
        >
          Return to Overview →
        </Link>
      </div>
    </div>
  );
}
