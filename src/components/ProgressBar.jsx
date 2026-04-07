const STEP_LABELS = ['Business Info', 'Social Media', 'Photos', 'Brand Colors', 'Review']

export default function ProgressBar({ currentStep, totalSteps }) {
  const pct = ((currentStep - 1) / (totalSteps - 1)) * 100

  return (
    <div className="w-full max-w-2xl mb-10">
      {/* Step label */}
      <div className="flex justify-between items-center mb-3">
        <span style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          fontSize: '13px',
          color: 'var(--blue)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>
          Step {currentStep} of {totalSteps}
        </span>
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: '13px',
          color: 'var(--text-secondary)',
        }}>
          {STEP_LABELS[currentStep - 1]}
        </span>
      </div>

      {/* Track */}
      <div className="relative w-full h-1 rounded-full overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.06)' }}>
        {/* Fill */}
        <div
          style={{
            position: 'absolute',
            left: 0, top: 0, bottom: 0,
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #00D4FF, #00FFE0)',
            borderRadius: '9999px',
            transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 0 12px rgba(0, 212, 255, 0.7)',
          }}
        />
      </div>

      {/* Step dots */}
      <div className="flex justify-between mt-3">
        {STEP_LABELS.map((label, i) => {
          const stepNum = i + 1
          const isCompleted = stepNum < currentStep
          const isActive = stepNum === currentStep
          return (
            <div key={label} className="flex flex-col items-center gap-1.5">
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  transition: 'all 0.3s ease',
                  background: isCompleted
                    ? 'linear-gradient(135deg, #00D4FF, #00FFE0)'
                    : isActive
                    ? '#00D4FF'
                    : 'rgba(255,255,255,0.08)',
                  boxShadow: isActive ? '0 0 10px rgba(0,212,255,0.8)' : isCompleted ? '0 0 6px rgba(0,212,255,0.4)' : 'none',
                  transform: isActive ? 'scale(1.4)' : 'scale(1)',
                }}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
