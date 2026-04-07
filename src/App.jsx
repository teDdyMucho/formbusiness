import { useState } from 'react'
import ProgressBar from './components/ProgressBar'
import Step1BusinessInfo from './components/steps/Step1BusinessInfo'
import Step2SocialMedia from './components/steps/Step2SocialMedia'
import Step3ProjectPhotos from './components/steps/Step3ProjectPhotos'
import Step4BrandColors from './components/steps/Step4BrandColors'
import Step5Review from './components/steps/Step5Review'
import SuccessScreen from './components/SuccessScreen'

const TOTAL_STEPS = 5

const initialFormData = {
  businessInfo: {
    name: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    logoFile: null,
    logoFileName: '',
  },
  socialMedia: {
    platforms: {
      facebook: { selected: false, url: '' },
      instagram: { selected: false, url: '' },
      tiktok: { selected: false, url: '' },
      linkedin: { selected: false, url: '' },
      twitter: { selected: false, url: '' },
      youtube: { selected: false, url: '' },
      pinterest: { selected: false, url: '' },
      snapchat: { selected: false, url: '' },
    },
    yelp: { hasListing: null, url: '' },
    googleMaps: { hasListing: null, url: '' },
  },
  projectPhotos: [],
  brandColors: {
    primary: '#00D4FF',
    secondary: '#0D1117',
    accent: '#00FFE0',
  },
}

export default function App() {
  const [currentStep, setCurrentStep] = useState(1)
  const [direction, setDirection] = useState('forward')
  const [formData, setFormData] = useState(initialFormData)
  const [submitted, setSubmitted] = useState(false)
  const [animKey, setAnimKey] = useState(0)

  const updateBusinessInfo = (field, value) => {
    setFormData(prev => ({
      ...prev,
      businessInfo: { ...prev.businessInfo, [field]: value },
    }))
  }

  const updateSocialMedia = (data) => {
    setFormData(prev => ({
      ...prev,
      socialMedia: typeof data === 'function' ? data(prev.socialMedia) : { ...prev.socialMedia, ...data },
    }))
  }

  const updateProjectPhotos = (photos) => {
    setFormData(prev => ({ ...prev, projectPhotos: photos }))
  }

  const updateBrandColors = (colors) => {
    setFormData(prev => ({ ...prev, brandColors: { ...prev.brandColors, ...colors } }))
  }

  const goNext = () => {
    setDirection('forward')
    setAnimKey(k => k + 1)
    setCurrentStep(s => Math.min(s + 1, TOTAL_STEPS))
  }

  const goBack = () => {
    setDirection('back')
    setAnimKey(k => k + 1)
    setCurrentStep(s => Math.max(s - 1, 1))
  }

  const handleSuccess = () => setSubmitted(true)

  if (submitted) return <SuccessScreen businessName={formData.businessInfo.name} />

  const stepProps = {
    formData,
    onNext: goNext,
    onBack: goBack,
    currentStep,
    totalSteps: TOTAL_STEPS,
  }

  const animClass = direction === 'forward' ? 'step-enter' : 'step-enter-back'

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4">
      {/* Header */}
      <div className="w-full max-w-2xl mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-7 h-7 rounded-md flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #00D4FF, #00FFE0)', boxShadow: '0 0 16px rgba(0,212,255,0.5)' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L13 4.5V9.5L7 13L1 9.5V4.5L7 1Z" fill="white" fillOpacity="0.9"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '15px', color: 'var(--text-secondary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Business Onboarding
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />

      {/* Step Content */}
      <div key={animKey} className={`w-full max-w-2xl ${animClass}`}>
        {currentStep === 1 && (
          <Step1BusinessInfo
            data={formData.businessInfo}
            onChange={updateBusinessInfo}
            {...stepProps}
          />
        )}
        {currentStep === 2 && (
          <Step2SocialMedia
            data={formData.socialMedia}
            onChange={updateSocialMedia}
            {...stepProps}
          />
        )}
        {currentStep === 3 && (
          <Step3ProjectPhotos
            photos={formData.projectPhotos}
            onChange={updateProjectPhotos}
            {...stepProps}
          />
        )}
        {currentStep === 4 && (
          <Step4BrandColors
            colors={formData.brandColors}
            businessName={formData.businessInfo.name}
            onChange={updateBrandColors}
            {...stepProps}
          />
        )}
        {currentStep === 5 && (
          <Step5Review
            formData={formData}
            onSuccess={handleSuccess}
            {...stepProps}
          />
        )}
      </div>
    </div>
  )
}
