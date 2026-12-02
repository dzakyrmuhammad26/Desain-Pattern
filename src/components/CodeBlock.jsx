import { useMemo } from 'react'
import Prism from 'prismjs'
import 'prismjs/components/prism-clike'
import 'prismjs/components/prism-java'
import 'prismjs/components/prism-bash'

Prism.languages.tree = {
  comment: /(?:←|#).*/,
  punctuation: /[├└│─]+/,
  property: /[a-zA-Z0-9_.-]+\//,
  string: /\.[a-zA-Z0-9_.-]+|[a-zA-Z0-9_-]+\.(?:java|class|md|txt)/,
}

function escapeHtml(str) {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function splitHighlightedHtmlIntoLines(html) {
  const rawLines = (html || '').split('\n')
  const result = []
  const openTags = []

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i]
    const prefix = openTags.join('')

    const tagRegex = /<\/?([a-zA-Z0-9]+)(?:\s+[^>]*?)?>/g
    let match
    const currentLineOpenTags = [...openTags]

    while ((match = tagRegex.exec(line)) !== null) {
      const fullTag = match[0]
      if (fullTag.startsWith('</')) {
        currentLineOpenTags.pop()
      } else if (!fullTag.endsWith('/>')) {
        currentLineOpenTags.push(fullTag)
      }
    }

    const closingTags = []
    for (let j = currentLineOpenTags.length - 1; j >= 0; j--) {
      closingTags.push('</span>')
    }
    const postfix = closingTags.join('')

    result.push(prefix + line + postfix)
    openTags.length = 0
    openTags.push(...currentLineOpenTags)
  }

  return result
}

/**
 * CodeBlock supporting Java/Bash/Tree syntax highlighting,
 * PDF-style left badge + subtitle header, yellow/green line highlights,
 * and dark terminal/output variants.
 */
export default function CodeBlock({
  code = '',
  language = 'java',
  label = '',
  title = '',
  variant = 'code',
  yellowLines = [],
  greenLines = [],
  startLine = 1,
}) {
  const isTerminal = variant === 'terminal' || variant === 'output'

  const langKey = useMemo(() => {
    if (variant === 'output') return 'plaintext'
    if (variant === 'terminal') return 'bash'
    const l = (language || '').toLowerCase().trim()
    if (l === 'sh' || l === 'bash' || l === 'terminal' || l === 'shell') return 'bash'
    if (l === 'tree') return 'tree'
    if (l === 'plaintext' || l === 'output' || l === 'txt') return 'plaintext'
    return l || 'java'
  }, [language, variant])

  const lines = useMemo(() => {
    const grammar = Prism.languages[langKey]
    const cleanCode = (code || '').replace(/\n$/, '')
    const highlighted = grammar ? Prism.highlight(cleanCode, grammar, langKey) : escapeHtml(cleanCode)
    return splitHighlightedHtmlIntoLines(highlighted)
  }, [code, langKey])

  const yellowSet = useMemo(() => new Set(yellowLines), [yellowLines])
  const greenSet = useMemo(() => new Set(greenLines), [greenLines])

  const headerLabel = label || (variant === 'output' ? 'Output' : variant === 'terminal' ? 'Terminal' : '')
  const badgeLang = variant === 'output' ? 'OUTPUT' : variant === 'terminal' ? 'TERMINAL' : langKey.toUpperCase()

  return (
    <div className={`docs-codeblock-container ${isTerminal ? 'is-terminal' : ''}`}>
      <div className="docs-codeblock-header">
        <div className="docs-codeblock-title-group">
          {headerLabel && <span className="docs-codeblock-label">{headerLabel}</span>}
          {title && <span className="docs-codeblock-filename">{title}</span>}
          {!headerLabel && !title && <span className="docs-codeblock-filename">Java</span>}
        </div>
        <div className="docs-codeblock-meta">
          {yellowLines.length > 0 && (
            <span className="code-legend-chip code-legend-yellow" title="Baris fokus / perubahan">
              <span className="code-legend-dot" /> Fokus
            </span>
          )}
          {greenLines.length > 0 && (
            <span className="code-legend-chip code-legend-green" title="Baris baru yang ditambahkan">
              <span className="code-legend-dot" /> Tambahan
            </span>
          )}
          <span className="docs-codeblock-lang-badge">{badgeLang}</span>
        </div>
      </div>

      <pre className="docs-codeblock-pre">
        <code>
          {lines.map((lineHtml, idx) => {
            const lineNumber = startLine + idx
            const isGreen = greenSet.has(lineNumber)
            const isYellow = !isGreen && yellowSet.has(lineNumber)
            const lineClass = isGreen
              ? 'code-line highlighted-green'
              : isYellow
                ? 'code-line highlighted-yellow'
                : 'code-line'

            return (
              <div key={idx} className={lineClass}>
                {!isTerminal && <span className="line-number">{lineNumber}</span>}
                <span
                  className="line-content"
                  dangerouslySetInnerHTML={{ __html: lineHtml || ' ' }}
                />
              </div>
            )
          })}
        </code>
      </pre>
    </div>
  )
}
