import React from 'react';

export function AIAvatarGraphic({ isSpeaking, isListening, interviewerGender = 'female', name = 'Dr. Sarah Lin' }) {
  const isFemale = interviewerGender === 'female';

  return (
    <div 
      title={name}
      style={{
      position: 'relative',
      width: '120px',
      height: '120px',
      margin: '0 auto 0.75rem',
      borderRadius: '50%',
      backgroundColor: '#1E293B',
      border: isSpeaking ? '3px solid #3B82F6' : isListening ? '3px solid #10B981' : '3px solid #475569',
      boxShadow: isSpeaking 
        ? '0 0 25px rgba(59, 130, 246, 0.45)' 
        : isListening 
        ? '0 0 25px rgba(16, 185, 129, 0.35)' 
        : '0 4px 12px rgba(0, 0, 0, 0.25)',
      overflow: 'hidden',
      transition: 'all 0.25s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <svg
        viewBox="0 0 120 120"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block' }}
      >
        <defs>
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>

        {/* Background circle */}
        <circle cx="60" cy="60" r="60" fill="url(#bgGrad)" />

        {isFemale ? (
          /* Female Avatar (Dr. Sarah Lin) */
          <g>
            {/* Hair Back */}
            <path d="M30 45 C30 20, 90 20, 90 45 C90 75, 85 85, 85 85 L35 85 C35 85, 30 75, 30 45 Z" fill="#18181B" />

            {/* Suit & Shoulders */}
            <path d="M22 120 L38 88 L82 88 L98 120 Z" fill="url(#suitGrad)" />
            {/* Inner Blouse Collar */}
            <path d="M50 88 L60 102 L70 88 Z" fill="#2563EB" />
            {/* White Lapel */}
            <path d="M44 88 L60 108 L52 120 L30 120 Z" fill="#E2E8F0" />
            <path d="M76 88 L60 108 L68 120 L90 120 Z" fill="#E2E8F0" />

            {/* Neck */}
            <rect x="52" y="74" width="16" height="18" fill="#FDE68A" rx="3" />

            {/* Head */}
            <ellipse cx="60" cy="56" rx="22" ry="26" fill="#FEF3C7" />

            {/* Hair Front Bangs */}
            <path d="M36 46 C42 32, 78 30, 84 46 C80 38, 70 34, 60 34 C50 34, 40 38, 36 46 Z" fill="#18181B" />
            <path d="M36 46 C34 58, 35 68, 36 72 C39 60, 42 50, 42 46 Z" fill="#18181B" />
            <path d="M84 46 C86 58, 85 68, 84 72 C81 60, 78 50, 78 46 Z" fill="#18181B" />

            {/* Eyes */}
            <ellipse cx="50" cy="54" rx="2.5" ry="3" fill="#1E293B" />
            <ellipse cx="70" cy="54" rx="2.5" ry="3" fill="#1E293B" />
            {/* Eye reflections */}
            <circle cx="51" cy="53" r="1" fill="#FFFFFF" />
            <circle cx="71" cy="53" r="1" fill="#FFFFFF" />

            {/* Professional Glasses */}
            <rect x="42" y="49" width="16" height="10" rx="3" fill="none" stroke="#2563EB" strokeWidth="1.5" />
            <rect x="62" y="49" width="16" height="10" rx="3" fill="none" stroke="#2563EB" strokeWidth="1.5" />
            <line x1="58" y1="53" x2="62" y2="53" stroke="#2563EB" strokeWidth="1.5" />

            {/* Nose */}
            <path d="M59 58 L58 63 L62 63" fill="none" stroke="#D97706" strokeWidth="1" strokeLinecap="round" />

            {/* Mouth: Animated when speaking */}
            {isSpeaking ? (
              <ellipse cx="60" cy="71" rx="5" ry="4" fill="#991B1B">
                <animate attributeName="ry" values="2;5;2" dur="0.25s" repeatCount="indefinite" />
              </ellipse>
            ) : (
              <path d="M54 70 Q60 74 66 70" fill="none" stroke="#DC2626" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </g>
        ) : (
          /* Male Avatar (David Chen) */
          <g>
            {/* Hair */}
            <path d="M36 44 C34 26, 86 26, 84 44 C84 32, 75 28, 60 28 C45 28, 36 34, 36 44 Z" fill="#18181B" />

            {/* Suit & Shoulders */}
            <path d="M20 120 L38 88 L82 88 L100 120 Z" fill="url(#suitGrad)" />
            {/* Shirt & Tie */}
            <path d="M52 88 L60 100 L68 88 Z" fill="#FFFFFF" />
            <polygon points="58,92 62,92 64,115 60,120 56,115" fill="#2563EB" />

            {/* Neck */}
            <rect x="52" y="74" width="16" height="18" fill="#FDE68A" rx="2" />

            {/* Head */}
            <ellipse cx="60" cy="56" rx="21" ry="25" fill="#FEF3C7" />

            {/* Short Hair sideburns */}
            <rect x="37" y="44" width="5" height="16" fill="#18181B" rx="2" />
            <rect x="78" y="44" width="5" height="16" fill="#18181B" rx="2" />

            {/* Eyebrows */}
            <line x1="46" y1="48" x2="55" y2="48" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
            <line x1="65" y1="48" x2="74" y2="48" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />

            {/* Eyes */}
            <ellipse cx="51" cy="54" rx="2.5" ry="3" fill="#1E293B" />
            <ellipse cx="69" cy="54" rx="2.5" ry="3" fill="#1E293B" />
            <circle cx="52" cy="53" r="1" fill="#FFFFFF" />
            <circle cx="70" cy="53" r="1" fill="#FFFFFF" />

            {/* Nose */}
            <path d="M60 56 L58 64 L62 64" fill="none" stroke="#D97706" strokeWidth="1.2" strokeLinecap="round" />

            {/* Mouth: Animated when speaking */}
            {isSpeaking ? (
              <ellipse cx="60" cy="71" rx="5" ry="4" fill="#991B1B">
                <animate attributeName="ry" values="2;5;2" dur="0.25s" repeatCount="indefinite" />
              </ellipse>
            ) : (
              <path d="M54 70 Q60 74 66 70" fill="none" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </g>
        )}

        {/* Small Audio Live Pulse Dots */}
        {isSpeaking && (
          <g>
            <circle cx="106" cy="20" r="3" fill="#3B82F6">
              <animate attributeName="opacity" values="0.3;1;0.3" dur="0.6s" repeatCount="indefinite" />
            </circle>
            <circle cx="98" cy="20" r="2.5" fill="#60A5FA">
              <animate attributeName="opacity" values="1;0.3;1" dur="0.6s" repeatCount="indefinite" />
            </circle>
          </g>
        )}
      </svg>
    </div>
  );
}
