import { useState, useRef } from 'react'
import FormField, { Input, StepCard, NavButtons } from '../FormField'

export default function Step1BusinessInfo({ data, onChange, onNext, currentStep, totalSteps }) {
  const [errors, setErrors] = useState({})
  const [logoPreview, setLogoPreview] = useState(null)
  const fileRef = useRef()

  const validate = () => {
    const errs = {}
    if (!data.name.trim()) errs.name = 'Business name is required'
    if (!data.email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Enter a valid email address'
    if (!data.phone.trim()) errs.phone = 'Phone number is required'
    return errs
  }

  const handleNext = () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    onNext()
  }

  const handleLogoChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    onChange('logoFile', file)
    onChange('logoFileName', file.name)
    const reader = new FileReader()
    reader.onload = ev => setLogoPreview(ev.target.result)
    reader.readAsDataURL(file)
  }

  const clearError = (field) => {
    if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n })
  }

  return (
    <StepCard
      title="Tell us about your business"
      subtitle="This information powers your CRM, invoices, and client-facing pages."
    >
      <div className="flex flex-col gap-5">
        {/* Business Name */}
        <FormField label="Business Name" sublabel="Official name for invoices, pages & CRM" error={errors.name} required>
          <Input
            value={data.name}
            onChange={v => { onChange('name', v); clearError('name') }}
            placeholder="Acme Corporation"
            error={errors.name}
          />
        </FormField>

        {/* Email */}
        <FormField label="Business Email" sublabel="For login, notifications & campaigns" error={errors.email} required>
          <Input
            type="email"
            value={data.email}
            onChange={v => { onChange('email', v); clearError('email') }}
            placeholder="hello@yourbusiness.com"
            error={errors.email}
          />
        </FormField>

        {/* Phone */}
        <FormField label="Business Phone Number" sublabel="For SMS & contact" error={errors.phone} required>
          <Input
            type="tel"
            value={data.phone}
            onChange={v => { onChange('phone', v); clearError('phone') }}
            placeholder="+1 (555) 000-0000"
            error={errors.phone}
          />
        </FormField>

        {/* Address */}
        <FormField label="Business Address" sublabel="For billing & documentation">
          <Input
            value={data.address}
            onChange={v => onChange('address', v)}
            placeholder="123 Main St, New York, NY 10001"
          />
        </FormField>

        {/* Website */}
        <FormField label="Website / Domain" sublabel="For funnels, email & branding">
          <Input
            value={data.website}
            onChange={v => onChange('website', v)}
            placeholder="https://yourbusiness.com"
          />
        </FormField>

        {/* Logo Upload */}
        <FormField label="Logo / Branding" sublabel="Recommended for white-label & client-facing pages">
          <div
            onClick={() => fileRef.current.click()}
            style={{
              background: 'var(--bg-elevated)',
              border: '1px dashed var(--border-bright)',
              borderRadius: '12px',
              padding: '20px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--blue)'
              e.currentTarget.style.background = 'rgba(0,212,255,0.04)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border-bright)'
              e.currentTarget.style.background = 'var(--bg-elevated)'
            }}
          >
            {logoPreview ? (
              <>
                <img
                  src={logoPreview}
                  alt="Logo preview"
                  style={{ width: 56, height: 56, objectFit: 'contain', borderRadius: 8, background: 'var(--bg-surface)' }}
                />
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500 }}>
                    {data.logoFileName}
                  </p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--blue)', marginTop: 2 }}>
                    Click to change
                  </p>
                </div>
              </>
            ) : (
              <>
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: 'rgba(0,212,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect x="2" y="5" width="16" height="12" rx="2" stroke="#00D4FF" strokeWidth="1.5"/>
                    <circle cx="7" cy="9" r="1.5" stroke="#00D4FF" strokeWidth="1.5"/>
                    <path d="M2 14L6 10L9 13L13 9L18 14" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M10 5V2M10 2L8 4M10 2L12 4" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500 }}>
                    Upload your logo
                  </p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--text-muted)', marginTop: 2 }}>
                    PNG, JPG, SVG, WEBP — any size
                  </p>
                </div>
              </>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleLogoChange}
            style={{ display: 'none' }}
          />
        </FormField>
      </div>

      <NavButtons
        onNext={handleNext}
        currentStep={currentStep}
        totalSteps={totalSteps}
      />
    </StepCard>
  )
}
