import { useState } from 'react'
import { StepCard, NavButtons, Input } from '../FormField'
import FormField from '../FormField'

const PLATFORMS = [
  { key: 'facebook', label: 'Facebook', color: '#1877F2', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )},
  { key: 'instagram', label: 'Instagram', color: '#E4405F', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  )},
  { key: 'tiktok', label: 'TikTok', color: '#010101', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
  )},
  { key: 'linkedin', label: 'LinkedIn', color: '#0A66C2', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )},
  { key: 'twitter', label: 'Twitter/X', color: '#000000', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.254 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
    </svg>
  )},
  { key: 'youtube', label: 'YouTube', color: '#FF0000', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )},
  { key: 'pinterest', label: 'Pinterest', color: '#E60023', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
    </svg>
  )},
  { key: 'snapchat', label: 'Snapchat', color: '#FFFC00', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.172.084.299.084.129 0 .257-.045.316-.08.134-.09.252-.13.35-.13.154 0 .29.102.29.242.015.93-.454 1.35-.84 1.53-.133.064-.346.09-.571.09-.046 0-.092 0-.13-.002-.055 1.182-.554 2.55-1.356 3.637-.796 1.087-2.046 1.93-3.622 2.27v.025c.015.037.026.076.026.116 0 .233-.102.47-.376.847-.325.443-.906.855-1.793.855-.435 0-.72-.094-.976-.171-.256-.08-.47-.146-.753-.146-.273 0-.49.07-.74.144-.254.078-.54.173-.98.173-1.18 0-1.736-.8-1.903-1.168-.096-.224-.11-.432-.11-.433v-.018c-1.576-.34-2.826-1.183-3.622-2.27-.802-1.086-1.301-2.455-1.356-3.637-.038.002-.085.002-.131.002-.224 0-.437-.026-.57-.09-.387-.18-.856-.6-.841-1.53 0-.14.136-.242.29-.242.099 0 .217.04.351.13.06.035.187.08.316.08.127 0 .224-.039.3-.084a5.4 5.4 0 01-.033-.57l.002-.06c-.104-1.628-.23-3.654.299-4.847C7.859 1.07 11.217.793 12.206.793z"/>
    </svg>
  )},
]

export default function Step2SocialMedia({ data, onChange, onNext, onBack, currentStep, totalSteps }) {
  const togglePlatform = (key) => {
    onChange(prev => ({
      ...prev,
      platforms: {
        ...prev.platforms,
        [key]: { ...prev.platforms[key], selected: !prev.platforms[key].selected },
      },
    }))
  }

  const updatePlatformUrl = (key, url) => {
    onChange(prev => ({
      ...prev,
      platforms: {
        ...prev.platforms,
        [key]: { ...prev.platforms[key], url },
      },
    }))
  }

  const setYelp = (field, value) => {
    onChange(prev => ({ ...prev, yelp: { ...prev.yelp, [field]: value } }))
  }

  const setGoogleMaps = (field, value) => {
    onChange(prev => ({ ...prev, googleMaps: { ...prev.googleMaps, [field]: value } }))
  }

  return (
    <StepCard
      title="Social media presence"
      subtitle="Select the platforms your business is active on, then paste your profile URLs."
    >
      {/* Platform grid */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {PLATFORMS.map(({ key, label, color, icon }) => {
          const isSelected = data.platforms[key].selected
          return (
            <button
              key={key}
              onClick={() => togglePlatform(key)}
              style={{
                background: isSelected ? `${color}18` : 'var(--bg-elevated)',
                border: `1.5px solid ${isSelected ? color + '66' : 'var(--border)'}`,
                borderRadius: '12px',
                padding: '14px 8px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s',
                color: isSelected ? color : 'var(--text-secondary)',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = color + '44'
                  e.currentTarget.style.color = color
                }
              }}
              onMouseLeave={e => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.color = 'var(--text-secondary)'
                }
              }}
            >
              {isSelected && (
                <div style={{
                  position: 'absolute', top: 5, right: 5,
                  width: 14, height: 14, borderRadius: '50%',
                  background: color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <path d="M1.5 4L3.2 5.7L6.5 2.3" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
              <span style={{ display: 'flex' }}>{icon}</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 500, lineHeight: 1 }}>
                {label}
              </span>
            </button>
          )
        })}
      </div>

      {/* URL inputs for selected platforms */}
      {PLATFORMS.some(p => data.platforms[p.key].selected) && (
        <div className="flex flex-col gap-3 mb-6">
          <div style={{
            height: '1px',
            background: 'var(--border)',
            marginBottom: '4px',
          }} />
          <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '13px', color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Profile URLs
          </p>
          {PLATFORMS.filter(p => data.platforms[p.key].selected).map(({ key, label, color }) => (
            <div key={key} className="flex items-center gap-3">
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: `${color}20`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ color, display: 'flex' }}>
                  {PLATFORMS.find(p => p.key === key)?.icon}
                </span>
              </div>
              <Input
                value={data.platforms[key].url}
                onChange={v => updatePlatformUrl(key, v)}
                placeholder={`${label} profile URL or @handle`}
              />
            </div>
          ))}
        </div>
      )}

      {/* Yelp & Google separator */}
      <div style={{ height: '1px', background: 'var(--border)', marginBottom: '16px' }} />

      {/* Yelp */}
      <div className="flex flex-col gap-3 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)' }}>
              Yelp Listing
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--text-muted)' }}>
              Do you have a Yelp listing?
            </p>
          </div>
          <div className="flex gap-2">
            {[true, false].map(val => (
              <button
                key={String(val)}
                onClick={() => setYelp('hasListing', val)}
                style={{
                  padding: '7px 16px',
                  borderRadius: '8px',
                  border: `1.5px solid ${data.yelp.hasListing === val ? (val ? '#00D4FF' : 'rgba(255,100,100,0.5)') : 'var(--border)'}`,
                  background: data.yelp.hasListing === val ? (val ? 'rgba(0,212,255,0.12)' : 'rgba(255,100,100,0.08)') : 'var(--bg-elevated)',
                  color: data.yelp.hasListing === val ? (val ? 'var(--blue)' : '#FF6B6B') : 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {val ? 'Yes' : 'No'}
              </button>
            ))}
          </div>
        </div>
        {data.yelp.hasListing === true && (
          <Input
            value={data.yelp.url}
            onChange={v => setYelp('url', v)}
            placeholder="https://yelp.com/biz/your-business"
          />
        )}
      </div>

      {/* Google Maps */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)' }}>
              Google Business
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--text-muted)' }}>
              Do you have a Google Business / Maps listing?
            </p>
          </div>
          <div className="flex gap-2">
            {[true, false].map(val => (
              <button
                key={String(val)}
                onClick={() => setGoogleMaps('hasListing', val)}
                style={{
                  padding: '7px 16px',
                  borderRadius: '8px',
                  border: `1.5px solid ${data.googleMaps.hasListing === val ? (val ? '#00D4FF' : 'rgba(255,100,100,0.5)') : 'var(--border)'}`,
                  background: data.googleMaps.hasListing === val ? (val ? 'rgba(0,212,255,0.12)' : 'rgba(255,100,100,0.08)') : 'var(--bg-elevated)',
                  color: data.googleMaps.hasListing === val ? (val ? 'var(--blue)' : '#FF6B6B') : 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {val ? 'Yes' : 'No'}
              </button>
            ))}
          </div>
        </div>
        {data.googleMaps.hasListing === true && (
          <Input
            value={data.googleMaps.url}
            onChange={v => setGoogleMaps('url', v)}
            placeholder="https://maps.google.com/..."
          />
        )}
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
