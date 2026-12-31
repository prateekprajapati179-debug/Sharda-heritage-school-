import React from 'react';

interface SchoolCrestProps {
  initials?: string;
  logoUrl?: string;
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
}

export const SchoolCrest: React.FC<SchoolCrestProps> = ({
  initials = 'SHS',
  logoUrl,
  size = 'md',
  inverted = false,
}) => {
  const dims =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-14 w-14' : 'h-10 w-10';

  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt="School crest"
        referrerPolicy="no-referrer"
        className={`${dims} rounded-sm object-contain shrink-0`}
      />
    );
  }

  const strokeColor = inverted ? '#E5C672' : '#0F294A';
  const fillColor = inverted ? '#0F294A' : '#FAF9F6';
  const accentColor = '#C6A048';
  const textColor = inverted ? '#FAF9F6' : '#0F294A';

  return (
    <svg
      viewBox="0 0 64 64"
      className={`${dims} shrink-0`}
      role="img"
      aria-label={`${initials} crest`}
    >
      <path
        d="M32 4 L54 12 V30 C54 44.5 44.2 54.5 32 60 C19.8 54.5 10 44.5 10 30 V12 Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="2.5"
      />
      <path
        d="M32 9.5 L49 16 V30 C49 41.2 41.4 49.4 32 54 C22.6 49.4 15 41.2 15 30 V16 Z"
        fill="none"
        stroke={accentColor}
        strokeWidth="1.25"
      />
      {/* Open book emblem */}
      <path
        d="M21 38 Q26.5 35.5 32 38 Q37.5 35.5 43 38 V44 Q37.5 41.5 32 44 Q26.5 41.5 21 44 Z"
        fill="none"
        stroke={accentColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <line x1="32" y1="38" x2="32" y2="44" stroke={accentColor} strokeWidth="1.4" />
      <text
        x="32"
        y="30"
        textAnchor="middle"
        fill={textColor}
        fontSize="11.5"
        fontWeight="700"
        fontFamily="Playfair Display, Georgia, serif"
        letterSpacing="1"
      >
        {initials.slice(0, 3).toUpperCase()}
      </text>
    </svg>
  );
};
