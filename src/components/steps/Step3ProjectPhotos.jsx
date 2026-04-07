import { useState, useRef, useCallback } from 'react'
import { StepCard, NavButtons } from '../FormField'

const MAX_PHOTOS = 10
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp']

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function Step3ProjectPhotos({ photos, onChange, onNext, onBack, currentStep, totalSteps }) {
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef()

  const addFiles = useCallback((files) => {
    setError('')
    const validFiles = Array.from(files).filter(f => ACCEPTED.includes(f.type))
    if (validFiles.length < files.length) {
      setError('Some files were skipped. Only JPG, PNG, and WEBP are accepted.')
    }
    const remaining = MAX_PHOTOS - photos.length
    if (remaining <= 0) {
      setError(`Maximum ${MAX_PHOTOS} photos allowed.`)
      return
    }
    const toAdd = validFiles.slice(0, remaining)
    const newPhotos = toAdd.map(file => ({
      file,
      name: file.name,
      size: file.size,
      preview: URL.createObjectURL(file),
      id: `${file.name}-${file.lastModified}-${Math.random()}`,
    }))
    onChange([...photos, ...newPhotos])
  }, [photos, onChange])

  const removePhoto = (id) => {
    const updated = photos.filter(p => p.id !== id)
    onChange(updated)
  }

  const onDragOver = (e) => { e.preventDefault(); setDragging(true) }
  const onDragLeave = () => setDragging(false)
  const onDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    addFiles(e.dataTransfer.files)
  }

  return (
    <StepCard
      title="Project photos"
      subtitle="Showcase your work. Upload up to 10 portfolio images."
    >
      {/* Drop zone */}
      <div
        onClick={() => fileRef.current.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        style={{
          border: `2px dashed ${dragging ? 'var(--blue)' : 'var(--border-bright)'}`,
          borderRadius: '16px',
          padding: '40px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer',
          background: dragging ? 'rgba(0,212,255,0.06)' : 'var(--bg-elevated)',
          transition: 'all 0.2s',
          marginBottom: '20px',
        }}
        onMouseEnter={e => {
          if (!dragging) {
            e.currentTarget.style.borderColor = 'var(--blue)'
            e.currentTarget.style.background = 'rgba(0,212,255,0.04)'
          }
        }}
        onMouseLeave={e => {
          if (!dragging) {
            e.currentTarget.style.borderColor = 'var(--border-bright)'
            e.currentTarget.style.background = 'var(--bg-elevated)'
          }
        }}
      >
        <div style={{
          width: 56, height: 56, borderRadius: 14,
          background: dragging ? 'rgba(0,212,255,0.2)' : 'rgba(0,212,255,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s',
          boxShadow: dragging ? '0 0 24px rgba(0,212,255,0.4)' : 'none',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="17 8 12 3 7 8" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="12" y1="3" x2="12" y2="15" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)' }}>
            {dragging ? 'Drop to upload' : 'Drag photos here or click to browse'}
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-muted)', marginTop: 4 }}>
            JPG, PNG, WEBP · Max {MAX_PHOTOS} photos · {photos.length}/{MAX_PHOTOS} uploaded
          </p>
        </div>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        multiple
        onChange={e => addFiles(e.target.files)}
        style={{ display: 'none' }}
      />

      {error && (
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: '#FF8C42', marginBottom: '12px' }}>
          {error}
        </p>
      )}

      {/* Photo grid */}
      {photos.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px',
        }}>
          {photos.map(photo => (
            <div key={photo.id} style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden' }}>
              <img
                src={photo.preview}
                alt={photo.name}
                style={{
                  width: '100%',
                  aspectRatio: '1',
                  objectFit: 'cover',
                  display: 'block',
                  background: 'var(--bg-surface)',
                }}
              />
              {/* Overlay with info + remove */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(8,11,18,0.9) 0%, transparent 50%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '8px',
                opacity: 0,
                transition: 'opacity 0.2s',
              }}
              className="photo-overlay"
              onMouseEnter={e => e.currentTarget.style.opacity = '1'}
              onMouseLeave={e => e.currentTarget.style.opacity = '0'}
              >
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', color: 'var(--text-primary)', lineHeight: 1.3, fontWeight: 500 }}>
                  {photo.name.length > 18 ? photo.name.slice(0, 15) + '…' : photo.name}
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', color: 'var(--text-muted)' }}>
                  {formatSize(photo.size)}
                </p>
              </div>
              {/* Remove button */}
              <button
                onClick={(e) => { e.stopPropagation(); removePhoto(photo.id) }}
                style={{
                  position: 'absolute',
                  top: 6, right: 6,
                  width: 24, height: 24,
                  borderRadius: '50%',
                  background: 'rgba(8,11,18,0.8)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  backdropFilter: 'blur(4px)',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(255, 80, 80, 0.8)'
                  e.currentTarget.style.borderColor = 'transparent'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(8,11,18,0.8)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                }}
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          ))}

          {/* Add more tile */}
          {photos.length < MAX_PHOTOS && (
            <div
              onClick={() => fileRef.current.click()}
              style={{
                aspectRatio: '1',
                borderRadius: '12px',
                border: '1.5px dashed var(--border)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer',
                background: 'var(--bg-elevated)',
                transition: 'all 0.2s',
                color: 'var(--text-muted)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--blue)'
                e.currentTarget.style.color = 'var(--blue)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.color = 'var(--text-muted)'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 500 }}>Add more</span>
            </div>
          )}
        </div>
      )}

      <NavButtons
        onBack={onBack}
        onNext={onNext}
        currentStep={currentStep}
        totalSteps={totalSteps}
      />
    </StepCard>
  )
}
