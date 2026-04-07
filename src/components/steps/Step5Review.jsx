import { useState } from 'react'
import { StepCard, NavButtons } from '../FormField'
import { submitFormData } from '../../utils/webhook'

const PLATFORM_NAMES = {
  facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok',
  linkedin: 'LinkedIn', twitter: 'Twitter/X', youtube: 'YouTube',
  pinterest: 'Pinterest', snapchat: 'Snapchat',
}

function Section({ title, children }) {
  return (
    <div style={{
      background: 'var(--bg-elevated)',
      border: '1px solid var(--border)',
      borderRadius: '14px',
      padding: '16px 20px',
      marginBottom: '12px',
    }}>
      <p style={{
        fontFamily: 'var(--font-heading)',
        fontWeight: 700,
        fontSize: '11px',
        color: 'var(--text-muted)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        marginBottom: '12px',
      }}>
        {title}
      </p>
      {children}
    </div>
  )
}

function Row({ label, value }) {
  if (!value) return null
  return (
    <div className="flex items-start justify-between gap-4 py-1.5"
      style={{ borderBottom: '1px solid var(--border)', gap: 16 }}>
      <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)', flexShrink: 0 }}>
        {label}
      </span>
      <span style={{
        fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-primary)',
        fontWeight: 500, textAlign: 'right', wordBreak: 'break-all',
      }}>
        {value}
      </span>
    </div>
  )
}

export default function Step5Review({ formData, onBack, onSuccess, currentStep, totalSteps }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const { businessInfo, socialMedia, projectPhotos, brandColors } = formData

  const selectedPlatforms = Object.entries(socialMedia.platforms)
    .filter(([, val]) => val.selected)

  const handleSubmit = async () => {
    setLoading(true)
    setError(null)
    try {
      await submitFormData(formData)
      onSuccess()
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <StepCard
      title="Review & submit"
      subtitle="Everything look right? Submit when you're ready."
    >
      {/* Business Info */}
      <Section title="Business Information">
        <Row label="Name" value={businessInfo.name} />
        <Row label="Email" value={businessInfo.email} />
        <Row label="Phone" value={businessInfo.phone} />
        <Row label="Address" value={businessInfo.address} />
        <Row label="Website" value={businessInfo.website} />
        {businessInfo.logoFileName && (
          <Row label="Logo" value={businessInfo.logoFileName} />
        )}
      </Section>

      {/* Social Media */}
      <Section title="Social Media">
        {selectedPlatforms.length === 0 && socialMedia.yelp.hasListing !== true && socialMedia.googleMaps.hasListing !== true ? (
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)' }}>
            No social profiles added
          </p>
        ) : (
          <>
            {selectedPlatforms.map(([key, val]) => (
              <Row key={key} label={PLATFORM_NAMES[key]} value={val.url || '(selected, no URL)'} />
            ))}
            {socialMedia.yelp.hasListing === true && (
              <Row label="Yelp" value={socialMedia.yelp.url || '(listing confirmed)'} />
            )}
            {socialMedia.googleMaps.hasListing === true && (
              <Row label="Google Business" value={socialMedia.googleMaps.url || '(listing confirmed)'} />
            )}
          </>
        )}
      </Section>

      {/* Project Photos */}
      <Section title="Project Photos">
        {projectPhotos.length === 0 ? (
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)' }}>
            No photos uploaded
          </p>
        ) : (
          <>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: 10 }}>
              {projectPhotos.length} photo{projectPhotos.length !== 1 ? 's' : ''} ready to upload
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {projectPhotos.map(photo => (
                <img
                  key={photo.id}
                  src={photo.preview}
                  alt={photo.name}
                  style={{
                    width: 52, height: 52,
                    objectFit: 'cover',
                    borderRadius: 8,
                    border: '1px solid var(--border)',
                  }}
                />
              ))}
            </div>
          </>
        )}
      </Section>

      {/* Brand Colors */}
      <Section title="Brand Colors">
        <div className="flex gap-4 items-center">
          {[
            { label: 'Primary', color: brandColors.primary },
            { label: 'Secondary', color: brandColors.secondary },
            { label: 'Accent', color: brandColors.accent },
          ].map(({ label, color }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: color,
                border: '2px solid rgba(255,255,255,0.1)',
                boxShadow: `0 0 16px ${color}50`,
              }} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'var(--text-muted)' }}>
                {label}
              </span>
              <code style={{ fontFamily: 'monospace', fontSize: '10px', color }}>
                {color.toUpperCase()}
              </code>
            </div>
          ))}
        </div>
      </Section>

      {/* Error */}
      {error && (
        <div style={{
          background: 'rgba(255, 80, 80, 0.08)',
          border: '1px solid rgba(255, 80, 80, 0.25)',
          borderRadius: '12px',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginTop: '8px',
        }}>
          <div className="flex items-center gap-3">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="8" stroke="#FF5050" strokeWidth="1.5"/>
              <path d="M9 5.5V9.5M9 12V12.01" stroke="#FF5050" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#FF8080' }}>
              {error}
            </span>
          </div>
          <button
            onClick={handleSubmit}
            style={{
              background: 'rgba(255,80,80,0.15)',
              border: '1px solid rgba(255,80,80,0.3)',
              borderRadius: 8,
              padding: '6px 14px',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: '12px',
              color: '#FF8080',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            Retry
          </button>
        </div>
      )}

      <NavButtons
        onBack={onBack}
        onSubmit={handleSubmit}
        loading={loading}
        currentStep={currentStep}
        totalSteps={totalSteps}
      />
    </StepCard>
  )
}
