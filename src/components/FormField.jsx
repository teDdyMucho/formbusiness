export default function FormField({ label, sublabel, error, children, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label style={{
        fontFamily: 'var(--font-heading)',
        fontWeight: 600,
        fontSize: '13px',
        color: error ? '#FF6B6B' : 'var(--text-primary)',
        letterSpacing: '0.04em',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
      }}>
        {label}
        {required && <span style={{ color: 'var(--blue)', fontSize: '11px' }}>*</span>}
      </label>
      {sublabel && (
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: '12px',
          color: 'var(--text-muted)',
          marginTop: '-2px',
        }}>
          {sublabel}
        </span>
      )}
      {children}
      {error && (
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: '12px',
          color: '#FF6B6B',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="5.5" stroke="#FF6B6B"/>
            <path d="M6 3.5V6.5M6 8.5V8.51" stroke="#FF6B6B" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          {error}
        </span>
      )}
    </div>
  )
}

export function Input({ value, onChange, placeholder, type = 'text', error, ...rest }) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        background: 'var(--bg-elevated)',
        border: `1px solid ${error ? '#FF6B6B44' : 'var(--border)'}`,
        borderRadius: '10px',
        padding: '11px 14px',
        fontFamily: 'var(--font-body)',
        fontSize: '14px',
        color: 'var(--text-primary)',
        width: '100%',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        outline: 'none',
      }}
      onFocus={e => {
        e.target.style.borderColor = 'var(--blue)'
        e.target.style.boxShadow = '0 0 0 3px rgba(0,212,255,0.08)'
      }}
      onBlur={e => {
        e.target.style.borderColor = error ? '#FF6B6B44' : 'var(--border)'
        e.target.style.boxShadow = 'none'
      }}
      {...rest}
    />
  )
}

export function StepCard({ title, subtitle, children }) {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: '20px',
      padding: '32px',
      backdropFilter: 'blur(12px)',
    }}>
      <div className="mb-6">
        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          fontSize: '26px',
          color: 'var(--text-primary)',
          letterSpacing: '-0.5px',
          marginBottom: '6px',
        }}>
          {title}
        </h2>
        {subtitle && (
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            color: 'var(--text-secondary)',
            lineHeight: 1.5,
          }}>
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </div>
  )
}

export function NavButtons({ onBack, onNext, onSubmit, currentStep, totalSteps, loading }) {
  return (
    <div className="flex justify-between items-center mt-8">
      {currentStep > 1 ? (
        <button
          onClick={onBack}
          disabled={loading}
          style={{
            background: 'transparent',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            padding: '11px 22px',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            fontSize: '14px',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            e.target.style.borderColor = 'var(--border-bright)'
            e.target.style.color = 'var(--text-primary)'
          }}
          onMouseLeave={e => {
            e.target.style.borderColor = 'var(--border)'
            e.target.style.color = 'var(--text-secondary)'
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back
        </button>
      ) : <div />}

      {onNext && (
        <button
          onClick={onNext}
          style={{
            background: 'linear-gradient(135deg, #00D4FF, #00B8D9)',
            border: 'none',
            borderRadius: '10px',
            padding: '11px 28px',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            fontSize: '14px',
            color: '#080B12',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.2s',
            boxShadow: '0 0 20px rgba(0,212,255,0.3)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-1px)'
            e.currentTarget.style.boxShadow = '0 0 30px rgba(0,212,255,0.5)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 0 20px rgba(0,212,255,0.3)'
          }}
        >
          Continue
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      )}

      {onSubmit && (
        <button
          onClick={onSubmit}
          disabled={loading}
          style={{
            background: loading ? 'rgba(0,212,255,0.3)' : 'linear-gradient(135deg, #00D4FF, #00FFE0)',
            border: 'none',
            borderRadius: '10px',
            padding: '13px 36px',
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: '15px',
            color: '#080B12',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'all 0.2s',
            boxShadow: loading ? 'none' : '0 0 24px rgba(0,212,255,0.4)',
            letterSpacing: '0.02em',
          }}
          onMouseEnter={e => {
            if (!loading) {
              e.currentTarget.style.transform = 'translateY(-1px)'
              e.currentTarget.style.boxShadow = '0 0 36px rgba(0,212,255,0.6)'
            }
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = loading ? 'none' : '0 0 24px rgba(0,212,255,0.4)'
          }}
        >
          {loading ? (
            <>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
                style={{ animation: 'spin 0.8s linear infinite' }}>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                <circle cx="9" cy="9" r="7" stroke="#080B12" strokeWidth="2" strokeDasharray="22 22" strokeLinecap="round"/>
              </svg>
              Submitting...
            </>
          ) : (
            <>
              Submit
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </>
          )}
        </button>
      )}
    </div>
  )
}
