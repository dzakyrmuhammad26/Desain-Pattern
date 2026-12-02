import { useEffect, useId, useRef, useState } from 'react'
import mermaid from 'mermaid'
import FormattedText from './FormattedText'
import { UML_DIAGRAMS } from '../data/umlDiagrams'

export default function MermaidDiagram({ diagram = 'factory-method' }) {
  const spec = UML_DIAGRAMS[diagram] || UML_DIAGRAMS['factory-method']
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0)
  const [isLight, setIsLight] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light'
  )
  const [renderError, setRenderError] = useState('')
  const containerRef = useRef(null)
  const reactId = useId().replace(/:/g, '')

  useEffect(() => {
    setSelectedRoleIdx(0)
  }, [diagram])

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsLight(document.documentElement.getAttribute('data-theme') === 'light')
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let cancelled = false

    async function renderDiagram() {
      if (!containerRef.current) return
      try {
        setRenderError('')
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'loose',
          theme: 'base',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
          themeVariables: {
            background: 'transparent',
            primaryColor: isLight ? '#eff6ff' : '#13233f',
            primaryTextColor: isLight ? '#0f172a' : '#f8fafc',
            secondaryTextColor: isLight ? '#0f172a' : '#f8fafc',
            tertiaryTextColor: isLight ? '#1e293b' : '#e2e8f0',
            labelTextColor: isLight ? '#1e293b' : '#e2e8f0',
            primaryBorderColor: isLight ? '#3b82f6' : '#3b82f6',
            lineColor: isLight ? '#475569' : '#94a3b8',
            textColor: isLight ? '#0f172a' : '#e2e8f0',
            mainBkg: isLight ? '#ffffff' : '#0f1624',
            nodeBorder: isLight ? '#94a3b8' : '#475569',
            clusterBkg: isLight ? '#f8fafc' : '#0b0f17',
            tertiaryColor: isLight ? '#f8fafc' : '#0b0f17',
            edgeLabelBackground: isLight ? '#f8fafc' : '#0b0f17',
            classText: isLight ? '#0f172a' : '#f8fafc',
            fontSize: '12px',
          },
          flowchart: {
            nodeSpacing: 26,
            rankSpacing: 34,
            diagramPadding: 8,
          },
          class: {
            useMaxWidth: false,
            padding: 8,
            nodeSpacing: 26,
            rankSpacing: 34,
          },
        })

        const definition = spec.buildChart(isLight)
        const uniqueSvgId = `uml-${diagram}-${reactId}-${isLight ? 'l' : 'd'}`
        const { svg } = await mermaid.render(uniqueSvgId, definition)

        if (!cancelled && containerRef.current) {
          containerRef.current.innerHTML = svg
          const svgEl = containerRef.current.querySelector('svg')
          if (svgEl) {
            svgEl.removeAttribute('height')
            svgEl.removeAttribute('width')
            svgEl.style.width = 'auto'
            svgEl.style.height = 'auto'
            svgEl.style.maxWidth = '100%'
            svgEl.style.maxHeight = 'clamp(240px, 50vh, 430px)'

            svgEl.querySelectorAll('.edgeLabel foreignObject').forEach((fo) => {
              fo.style.overflow = 'visible'
            })
            svgEl
              .querySelectorAll('.edgeLabel span, .edgeLabel p, .edgeLabel div, .edgeLabel text, .edgeLabel tspan')
              .forEach((el) => {
                el.style.color = isLight ? '#334155' : '#e2e8f0'
                el.style.fill = isLight ? '#334155' : '#e2e8f0'
                el.style.backgroundColor = 'transparent'
              })
          }
        }
      } catch (err) {
        if (!cancelled) {
          setRenderError(err?.message || 'Gagal merender diagram UML')
        }
      }
    }

    renderDiagram()
    return () => {
      cancelled = true
    }
  }, [diagram, isLight, reactId, spec])

  const roles = spec.roles || []
  const activeRole = roles[selectedRoleIdx] || roles[0] || null

  return (
    <figure className="dp-uml-wrapper">
      <div className="dp-uml-toolbar">
        <span className="dp-uml-title">{spec.title || 'Diagram Kelas'}</span>
        <div className="dp-uml-side-pills">
          {spec.pills.map((pill) => (
            <span
              key={pill.label}
              className={`dp-pill ${pill.variant === 'creator' ? 'dp-pill-creator' : 'dp-pill-product'}`}
            >
              {pill.label}
            </span>
          ))}
        </div>
      </div>

      <div className="dp-mermaid-stage">
        {renderError ? (
          <div className="dp-mermaid-error">{renderError}</div>
        ) : (
          <div ref={containerRef} className="dp-mermaid-svg-host" />
        )}
      </div>

      <figcaption className="dp-uml-caption">
        <strong>{spec.captionNumber}</strong> <FormattedText text={spec.captionText} />
      </figcaption>

      {spec.roles && spec.roles.length > 0 && (
        <div className="dp-uml-roles-panel">
          <div className="dp-uml-role-tabs" role="tablist" aria-label="Penjelasan peran pada diagram">
            {spec.roles.map((role, idx) => (
              <button
                key={role.name}
                type="button"
                role="tab"
                aria-selected={selectedRoleIdx === idx}
                className={`dp-trace-tab ${selectedRoleIdx === idx ? 'active' : ''}`}
                onClick={() => setSelectedRoleIdx(idx)}
              >
                {role.name}
              </button>
            ))}
          </div>

          {activeRole && (
            <div className={`dp-uml-inspector ${activeRole.variant}`}>
              <div className="dp-uml-inspector-top">
                <code>{activeRole.name}</code>
                <span className="dp-uml-inspector-role">{activeRole.badge}</span>
              </div>
              <p className="dp-uml-inspector-desc">{activeRole.description}</p>
            </div>
          )}
        </div>
      )}
    </figure>
  )
}
