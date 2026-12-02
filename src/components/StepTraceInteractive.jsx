import { useState } from 'react'
import CodeBlock from './CodeBlock'
import { RichText } from './FormattedText'

export default function StepTraceInteractive({ steps = [], closingText = '', closingSnippet = null, summaryText = '' }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [showAll, setShowAll] = useState(false)

  if (!steps || steps.length === 0) return null
  const currentStep = steps[activeIndex] || steps[0]

  return (
    <div className="dp-trace-box">
      <div className="dp-trace-header">
        <div className="dp-trace-tabs" role="tablist" aria-label="Urutan eksekusi program">
          {steps.map((step, idx) => (
            <button
              key={step.stepLabel}
              type="button"
              role="tab"
              aria-selected={!showAll && activeIndex === idx}
              className={`dp-trace-tab ${!showAll && activeIndex === idx ? 'active' : ''}`}
              onClick={() => {
                setShowAll(false)
                setActiveIndex(idx)
              }}
            >
              {step.stepLabel}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={`docs-btn-action ${showAll ? 'active' : ''}`}
          onClick={() => setShowAll((prev) => !prev)}
        >
          {showAll ? 'Mode Interaktif' : 'Tampilkan Semua'}
        </button>
      </div>

      {showAll ? (
        <div className="dp-trace-all-list">
          {steps.map((step) => (
            <div key={step.stepLabel} className="dp-trace-step-card">
              <RichText text={step.description} />
              <CodeBlock
                label={step.stepLabel}
                title={step.codeTitle}
                code={step.code}
                yellowLines={step.yellowLines}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="dp-trace-step-card">
          <RichText text={currentStep.description} />
          <CodeBlock
            label={currentStep.stepLabel}
            title={currentStep.codeTitle}
            code={currentStep.code}
            yellowLines={currentStep.yellowLines}
          />
          <div className="dp-trace-nav">
            <button
              type="button"
              className="docs-btn-action"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
            >
              ← Langkah Sebelumnya
            </button>
            <span className="dp-trace-counter">
              Langkah {activeIndex + 1} dari {steps.length}
            </span>
            <button
              type="button"
              className="docs-btn-action"
              disabled={activeIndex === steps.length - 1}
              onClick={() => setActiveIndex((prev) => Math.min(steps.length - 1, prev + 1))}
            >
              Langkah Berikutnya →
            </button>
          </div>
        </div>
      )}

      {closingText && (
        <div style={{ marginTop: '14px' }}>
          <RichText text={closingText} />
        </div>
      )}

      {closingSnippet && (
        <CodeBlock
          label={closingSnippet.label}
          title={closingSnippet.title}
          code={closingSnippet.code}
          yellowLines={closingSnippet.yellowLines}
        />
      )}

      {summaryText && (
        <div style={{ marginTop: '10px' }}>
          <RichText text={summaryText} />
        </div>
      )}
    </div>
  )
}
