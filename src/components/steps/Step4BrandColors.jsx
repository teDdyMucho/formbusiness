import { StepCard, NavButtons } from '../FormField'

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  } : { r: 0, g: 0, b: 0 }
}

function luminance(hex) {
  const { r, g, b } = hexToRgb(hex)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

function contrastText(bg) {
  return luminance(bg) > 0.5 ? '#0D0D0D' : '#FFFFFF'
}

const COLOR_FIELDS = [
  {
    key: 'primary',
    label: 'Primary Color',
    desc: 'Main brand color — buttons, headings, CTAs',
  },
  {
    key: 'secondary',
    label: 'Secondary Color',
    desc: 'Background and surface tones',
  },
  {
    key: 'accent',
    label: 'Accent Color',
    desc: 'Highlights, links, hover states',
  },
]

export default function Step4BrandColors({ colors, businessName, onChange, onNext, onBack, currentStep, totalSteps }) {
  const displayName = businessName?.trim() || 'Your Business'

  return (
    <StepCard
      title="Brand color palette"
      subtitle="Choose the colors that represent your brand. Watch the live preview update below."
    >
      {/* Color pickers */}
      <div className="flex flex-col gap-4 mb-8">
        {COLOR_FIELDS.map(({ key, label, desc }) => (
          <div key={key} className="flex items-center gap-4">
            {/* Color input */}
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <div style={{
                width: 52, height: 52,
                borderRadius: 12,
                background: colors[key],
                boxShadow: `0 0 20px ${colors[key]}60`,
                border: '2px solid rgba(255,255,255,0.1)',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'box-shadow 0.3s',
              }}>
                <input
                  type="color"
                  value={colors[key]}
                  onChange={e => onChange({ [key]: e.target.value })}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0,
                    width: '100%',
                    height: '100%',
                    cursor: 'pointer',
                  }}
                />
              </div>
            </div>

            <div style={{ flex: 1 }}>
              <div className="flex items-center gap-3 mb-1">
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)' }}>
                  {label}
                </p>
                <code style={{
                  fontFamily: 'monospace',
                  fontSize: '12px',
                  color: colors[key],
                  background: `${colors[key]}18`,
                  padding: '2px 8px',
                  borderRadius: 6,
                  border: `1px solid ${colors[key]}33`,
                }}>
                  {colors[key].toUpperCase()}
                </code>
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--text-muted)' }}>
                {desc}
              </p>
            </div>

            {/* Click-to-edit indicator */}
            <label style={{
              fontFamily: 'var(--font-body)',
              fontSize: '11px',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}>
              <input
                type="color"
                value={colors[key]}
                onChange={e => onChange({ [key]: e.target.value })}
                style={{ display: 'none' }}
              />
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M9.5 2.5L11.5 4.5L5 11H3V9L9.5 2.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Edit
            </label>
          </div>
        ))}
      </div>

      {/* Live Preview Card */}
      <div style={{
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid var(--border)',
        boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 24px ${colors.primary}18`,
      }}>
        {/* Card header / banner */}
        <div style={{
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
          padding: '24px 24px 16px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Decorative circles */}
          <div style={{
            position: 'absolute', top: -20, right: -20,
            width: 100, height: 100, borderRadius: '50%',
            background: 'rgba(255,255,255,0.1)',
          }} />
          <div style={{
            position: 'absolute', bottom: -30, right: 30,
            width: 60, height: 60, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)',
          }} />

          <div className="flex items-start justify-between">
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                background: 'rgba(255,255,255,0.15)',
                padding: '3px 10px',
                borderRadius: 20,
                marginBottom: 10,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: contrastText(colors.primary), opacity: 0.8 }} />
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '10px',
                  fontWeight: 600,
                  color: contrastText(colors.primary),
                  opacity: 0.8,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}>
                  Business Preview
                </span>
              </div>
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '22px',
                color: contrastText(colors.primary),
                letterSpacing: '-0.5px',
              }}>
                {displayName}
              </h3>
            </div>

            {/* Logo placeholder */}
            <div style={{
              width: 44, height: 44, borderRadius: 10,
              background: 'rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(8px)',
            }}>
              <span style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '16px',
                color: contrastText(colors.primary),
              }}>
                {displayName.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Card body */}
        <div style={{ background: colors.secondary, padding: '20px 24px' }}>
          <div className="flex items-center gap-3 mb-4">
            <div style={{
              flex: 1, height: 6, borderRadius: 3,
              background: `${colors.primary}40`,
              overflow: 'hidden',
            }}>
              <div style={{
                width: '68%', height: '100%',
                background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                borderRadius: 3,
              }} />
            </div>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '11px',
              color: colors.accent,
              fontWeight: 600,
            }}>
              68%
            </span>
          </div>

          <div className="flex gap-2">
            <button style={{
              flex: 1,
              padding: '9px',
              borderRadius: 8,
              border: 'none',
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
              color: contrastText(colors.primary),
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: '12px',
              cursor: 'default',
            }}>
              Get Started
            </button>
            <button style={{
              flex: 1,
              padding: '9px',
              borderRadius: 8,
              border: `1.5px solid ${colors.primary}66`,
              background: 'transparent',
              color: colors.primary,
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: '12px',
              cursor: 'default',
            }}>
              Learn More
            </button>
          </div>

          <div className="flex gap-2 mt-3">
            {['Services', 'Portfolio', 'Contact'].map(item => (
              <span key={item} style={{
                fontFamily: 'var(--font-body)',
                fontSize: '11px',
                color: colors.accent,
                padding: '3px 8px',
                borderRadius: 6,
                background: `${colors.accent}18`,
                border: `1px solid ${colors.accent}33`,
              }}>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Color strip */}
        <div className="flex">
          {[colors.primary, colors.secondary, colors.accent].map((color, i) => (
            <div key={i} style={{ flex: 1, height: 4, background: color }} />
          ))}
        </div>
      </div>

      <NavButtons
        onBack={onBack}
        onNext={onNext}
        currentStep={currentStep}
        totalSteps={totalSteps}
      />
    </StepCard>
  )
}
