import React from 'react';

export default function ProgressRing({
  radius = 60,
  stroke = 8,
  progress = 75,
  color = '#6366F1',
  gradientId = 'progressGradient',
  secondaryColor = '#38BDF8',
  label = '',
  sublabel = '',
  size = 140
}) {
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg
        height={size}
        width={size}
        style={{ transform: 'rotate(-90deg)', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor={secondaryColor} />
          </linearGradient>
          <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Background Track */}
        <circle
          stroke="rgba(255, 255, 255, 0.08)"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={size / 2}
          cy={size / 2}
        />

        {/* Animated Progress Stroke */}
        <circle
          stroke={`url(#${gradientId})`}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{
            strokeDashoffset,
            transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
            strokeLinecap: 'round'
          }}
          filter="url(#glowFilter)"
          r={normalizedRadius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>

      <div style={{
        position: 'absolute',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}>
        <span style={{
          fontSize: '1.75rem',
          fontWeight: '800',
          fontFamily: 'var(--font-display)',
          color: '#FFFFFF',
          lineHeight: 1
        }}>
          {progress}%
        </span>
        {label && (
          <span style={{
            fontSize: '0.72rem',
            fontWeight: '600',
            color: 'var(--text-secondary)',
            marginTop: '4px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {label}
          </span>
        )}
        {sublabel && (
          <span style={{ fontSize: '0.68rem', color: 'var(--accent-blue)', marginTop: '2px' }}>
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}
