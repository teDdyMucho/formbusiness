export default function SuccessScreen({ businessName }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 24px',
    }}>
      <div style={{
        maxWidth: 480,
        width: '100%',
        textAlign: 'center',
        animation: 'fadeIn 0.5s ease forwards',
      }}>
        {/* Animated checkmark circle */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '32px',
        }}>
          <div style={{
            position: 'relative',
            width: 96,
            height: 96,
          }}>
            {/* Outer glow ring */}
            <div style={{
              position: 'absolute',
              inset: -8,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)',
              animation: 'pulse-glow 2.5s ease-in-out infinite',
            }} />
            {/* Main circle */}
            <svg
              width="96"
              height="96"
              viewBox="0 0 96 96"
              fill="none"
              style={{ animation: 'circleGrow 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' }}
            >
              <circle
                cx="48"
                cy="48"
                r="44"
                fill="rgba(0,212,255,0.1)"
                stroke="url(#successGrad)"
                strokeWidth="2"
              />
              <defs>
                <linearGradient id="successGrad" x1="4" y1="4" x2="92" y2="92" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00D4FF"/>
                  <stop offset="1" stopColor="#00FFE0"/>
                </linearGradient>
              </defs>
              <path
                d="M30 48L43 61L66 36"
                stroke="url(#checkGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="50"
                strokeDashoffset="50"
                style={{
                  animation: 'checkmark 0.4s cubic-bezier(0.65, 0, 0.35, 1) 0.4s forwards',
                }}
              />
              <defs>
                <linearGradient id="checkGrad" x1="30" y1="48" x2="66" y2="36" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00D4FF"/>
                  <stop offset="1" stopColor="#00FFE0"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Heading */}
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 800,
          fontSize: '32px',
          color: 'var(--text-primary)',
          letterSpacing: '-0.8px',
          marginBottom: '12px',
          lineHeight: 1.15,
        }}>
          {businessName ? `${businessName} is all set!` : "You're all set!"}
        </h1>

        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '16px',
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
          marginBottom: '32px',
        }}>
          We've received your information.<br/>
          <span style={{ color: 'var(--blue)', fontWeight: 500 }}>We'll be in touch soon!</span>
        </p>

        {/* Status card */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '16px',
          padding: '20px 24px',
          marginBottom: '28px',
          textAlign: 'left',
        }}>
          {[
            { icon: '✓', label: 'Business profile received', done: true },
            { icon: '✓', label: 'Social media links saved', done: true },
            { icon: '✓', label: 'Photos & brand kit uploaded', done: true },
            { icon: '→', label: 'Our team will review within 24h', done: false },
          ].map(({ icon, label, done }, i) => (
            <div key={i} className="flex items-center gap-3"
              style={{
                padding: '8px 0',
                borderBottom: i < 3 ? '1px solid var(--border)' : 'none',
                animation: `fadeIn 0.3s ease ${0.6 + i * 0.1}s both`,
              }}>
              <div style={{
                width: 24, height: 24, borderRadius: 6, flexShrink: 0,
                background: done ? 'rgba(0,212,255,0.12)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${done ? 'rgba(0,212,255,0.3)' : 'var(--border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{
                  fontSize: '11px',
                  color: done ? 'var(--blue)' : 'var(--text-muted)',
                  fontWeight: 700,
                }}>
                  {icon}
                </span>
              </div>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                color: done ? 'var(--text-primary)' : 'var(--text-muted)',
                fontWeight: done ? 500 : 400,
              }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Decorative gradient line */}
        <div style={{
          height: 2,
          borderRadius: 1,
          background: 'linear-gradient(90deg, transparent, #00D4FF, #00FFE0, transparent)',
          opacity: 0.4,
          marginBottom: '24px',
        }} />

        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '13px',
          color: 'var(--text-muted)',
        }}>
          Questions? Reach out at{' '}
          <span style={{ color: 'var(--blue)' }}>support@yourbrand.com</span>
        </p>
      </div>
    </div>
  )
}
