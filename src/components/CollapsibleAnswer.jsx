import { useState } from 'react'
import CodeBlock from './CodeBlock'
import { RichText } from './FormattedText'

export default function CollapsibleAnswer({ answer }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="ws-collapse-card dp-answer-card">
      <button
        type="button"
        className="ws-collapse-trigger"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <div className="dp-answer-header">
          <span className="ws-badge ws-badge-edit">{answer.title}</span>
          <span className="dp-answer-summary">{answer.hint || 'Klik untuk membuka kunci jawaban'}</span>
        </div>
        <span className="dp-answer-toggle">
          {isOpen ? 'Tutup Jawaban ▲' : 'Buka Kunci Jawaban ▼'}
        </span>
      </button>

      {isOpen && (
        <div className="ws-collapse-body dp-answer-body">
          {answer.blocks.map((block, idx) => {
            if (block.type === 'text') {
              return <RichText key={idx} text={block.text} />
            }
            if (block.type === 'code') {
              return (
                <CodeBlock
                  key={idx}
                  label={block.label}
                  title={block.title}
                  language={block.language || 'java'}
                  variant={block.variant || 'code'}
                  code={block.code}
                  yellowLines={block.yellowLines}
                  greenLines={block.greenLines}
                />
              )
            }
            if (block.type === 'table') {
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
            }
            return null
          })}
        </div>
      )}
    </div>
  )
}
