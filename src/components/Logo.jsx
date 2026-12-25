import React from 'react';

/**
 * Emblème géométrique NNN PAY – Next Network Nation
 * Palette officielle : #071426, #102B49, #D5AD58, #F7F8FA.
 */
export default function Logo({ variant = 'light', compact = false, size = 40 }) {
  const textColor = variant === 'light' ? '#F7F8FA' : '#071426';
  const subColor = variant === 'light' ? 'rgba(247,248,250,0.64)' : '#3F5066';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.68rem', userSelect: 'none' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nnnGoldGrad" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F3DFAE" />
            <stop offset="0.52" stopColor="#D5AD58" />
            <stop offset="1" stopColor="#9A7629" />
          </linearGradient>
          <linearGradient id="nnnNavyGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#102B49" />
            <stop offset="1" stopColor="#071426" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#nnnNavyGrad)" stroke="url(#nnnGoldGrad)" strokeWidth="2.4" />
        <path
          d="M32 10L50 20.5V43.5L32 54L14 43.5V20.5L32 10Z"
          stroke="url(#nnnGoldGrad)"
          strokeWidth="2"
          fill="rgba(213,173,88,0.08)"
        />
        <path
          d="M22.5 41.5V22.5L41.5 41.5V22.5"
          stroke="url(#nnnGoldGrad)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22.5" cy="22.5" r="2.6" fill="#F3DFAE" />
        <circle cx="41.5" cy="41.5" r="2.6" fill="#F3DFAE" />
      </svg>

      {!compact && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.08 }} translate="no">
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.12rem',
              letterSpacing: '0.03em',
              color: textColor,
            }}
          >
            NNN <span style={{ color: '#D5AD58' }}>PAY</span>
          </span>
          <span
            style={{
              fontSize: '0.62rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: subColor,
              marginTop: '2px',
            }}
          >
            Next Network Nation
          </span>
        </span>
      )}
    </span>
  );
}
