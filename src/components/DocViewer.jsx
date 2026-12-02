import { RichText } from './FormattedText'
import CodeBlock from './CodeBlock'
import CalloutBox from './CalloutBox'
import MermaidDiagram from './MermaidDiagram'
import StepTraceInteractive from './StepTraceInteractive'
import CollapsibleAnswer from './CollapsibleAnswer'

function renderContentBlock(block, idx, docId, onJumpToSection) {
  const blockKey = `${docId}-${idx}`
  switch (block.type) {
    case 'text':
      return <RichText key={blockKey} text={block.text} />

    case 'heading':
      return (
        <h3 key={blockKey} id={block.id} className="docs-h3">
          {block.text}
        </h3>
      )

    case 'code':
      return (
        <CodeBlock
          key={blockKey}
          label={block.label}
          title={block.title}
          language={block.language || 'java'}
          variant={block.variant || 'code'}
          code={block.code}
          yellowLines={block.yellowLines}
          greenLines={block.greenLines}
        />
      )

    case 'callout':
      return <CalloutBox key={blockKey} type={block.calloutType} title={block.title} text={block.text} />

    case 'uml':
      return <MermaidDiagram key={blockKey} diagram={block.diagram || 'factory-method'} />

    case 'trace':
      return (
        <StepTraceInteractive
          key={blockKey}
          steps={block.steps}
          closingText={block.closingText}
          closingSnippet={block.closingSnippet}
          summaryText={block.summaryText}
        />
      )

    case 'table':
      return (
        <div key={idx} className="docs-table-container">
          <table className="docs-table">
            <thead>
              <tr>
                {block.headers.map((h, hIdx) => (
                  <th key={hIdx}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx}>
                      <RichText text={cell} className="dp-table-cell-p" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'exercises':
      return (
        <div key={idx} className="dp-exercise-list">
          {block.items.map((item) => (
            <div key={item.id} className="dp-exercise-card">
              <div className="dp-exercise-top">
                <span className="dp-exercise-badge">{item.label}</span>
                {item.difficulty && <span className="dp-exercise-tag">{item.difficulty}</span>}
              </div>
              <RichText text={item.text} />
            </div>
          ))}
        </div>
      )

    case 'answers':
      return (
        <div key={idx} className="dp-answers-list">
          {block.items.map((ans) => (
            <CollapsibleAnswer key={ans.id} answer={ans} />
          ))}
        </div>
      )

    case 'module-contents':
      return (
        <div key={idx} className="dp-isi-modul-card">
          <div className="dp-isi-modul-title">ISI MODUL</div>
          <div className="dp-isi-modul-grid">
            {block.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className="dp-isi-modul-link"
                onClick={() => onJumpToSection(docId, item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )

    default:
      return null
  }
}

export default function DocViewer({ activeDocId, allDocs = [], onSelectDoc, onJumpToSection }) {
  const docIndex = allDocs.findIndex((d) => d.id === activeDocId)
  const currentDoc = docIndex >= 0 ? allDocs[docIndex] : allDocs[0]
  if (!currentDoc) return null

  const prevDoc = docIndex > 0 ? allDocs[docIndex - 1] : null
  const nextDoc = docIndex < allDocs.length - 1 ? allDocs[docIndex + 1] : null
  const isPatternModule = currentDoc.id !== 'pengenalan'

  return (
    <article className="docs-content-main">
      <div className="docs-category-badge">{currentDoc.category}</div>
      <h1 className="docs-article-title">{currentDoc.title}</h1>
      <p className="docs-article-lead">{currentDoc.subtitle}</p>

      <div className="docs-divider-rule" />

      {isPatternModule &&
        renderContentBlock(
          {
            type: 'module-contents',
            items: currentDoc.sections.map((s) => ({ id: s.id, label: s.title })),
          },
          'isi-modul',
          currentDoc.id,
          onJumpToSection
        )}

      {currentDoc.sections.map((sec) => (
        <section key={sec.id} id={sec.id} className="dp-section">
          <h2 className="docs-h2">{sec.title}</h2>
          {sec.blocks.map((block, bIdx) => renderContentBlock(block, bIdx, currentDoc.id, onJumpToSection))}
        </section>
      ))}

      <div className="docs-pager">
        {prevDoc ? (
          <button type="button" className="docs-pager-btn" onClick={() => onSelectDoc(prevDoc.id)}>
            <span className="pager-label">Sebelumnya</span>
            <span className="pager-title">← {prevDoc.title}</span>
          </button>
        ) : (
          <div />
        )}

        {nextDoc ? (
          <button type="button" className="docs-pager-btn" onClick={() => onSelectDoc(nextDoc.id)}>
            <span className="pager-label">Modul Berikutnya</span>
            <span className="pager-title">{nextDoc.title} →</span>
          </button>
        ) : (
          <div />
        )}
      </div>
    </article>
  )
}
