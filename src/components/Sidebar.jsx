import { useEffect, useState } from 'react'

export default function Sidebar({
  activeDocId,
  activeSectionId = '',
  onSelectDoc,
  onJumpToSection,
  isOpen,
  onClose,
  patternDocs = [],
}) {
  const [expandedDocs, setExpandedDocs] = useState({
    'factory-method': true,
    'abstract-factory': false,
    builder: false,
    prototype: false,
  })

  useEffect(() => {
    if (activeDocId && activeDocId !== 'pengenalan') {
      setExpandedDocs((prev) => (prev[activeDocId] ? prev : { ...prev, [activeDocId]: true }))
    }
  }, [activeDocId])

  const toggleExpanded = (docId) => {
    setExpandedDocs((prev) => ({ ...prev, [docId]: !prev[docId] }))
  }

  const handleSelect = (id) => {
    onSelectDoc(id)
    if (window.innerWidth <= 768) {
      onClose()
    }
  }

  const handleJump = (docId, sectionId) => {
    onJumpToSection(docId, sectionId)
    if (window.innerWidth <= 768) {
      onClose()
    }
  }

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`docs-sidebar-left ${isOpen ? 'open' : ''}`}>
        <div className="docs-sidebar-select">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-emerald-light)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <span>Modul Belajar Mandiri</span>
          </div>
          <span
            style={{
              fontSize: '0.68rem',
              backgroundColor: 'var(--accent-active-bg)',
              color: 'var(--accent-emerald-light)',
              padding: '2px 6px',
              borderRadius: '4px',
              fontWeight: 700,
              border: '1px solid var(--accent-active-border)',
            }}
          >
            Java
          </span>
        </div>

        <div className="docs-sidebar-section-title">PENGANTAR</div>

        <button
          type="button"
          className={`docs-sidebar-link ${activeDocId === 'pengenalan' ? 'active' : ''}`}
          onClick={() => handleSelect('pengenalan')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            <span>Pengenalan Design Pattern</span>
          </div>
        </button>

        <div className="docs-sidebar-section-title">CREATIONAL PATTERNS ({patternDocs.length})</div>

        {patternDocs.map((doc) => {
          const isActive = activeDocId === doc.id
          const isExpanded = !!expandedDocs[doc.id]
          return (
            <div key={doc.id}>
              <button
                type="button"
                className={`docs-sidebar-link ${isActive ? 'active' : ''}`}
                onClick={() => {
                  handleSelect(doc.id)
                  setExpandedDocs((prev) => ({ ...prev, [doc.id]: true }))
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </svg>
                  <span>{doc.title}</span>
                </div>
                <span
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleExpanded(doc.id)
                  }}
                  style={{ display: 'inline-flex', padding: '2px' }}
                  title={isExpanded ? 'Tutup sub-bagian' : 'Buka sub-bagian'}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                      transition: 'transform 0.15s ease',
                    }}
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </span>
              </button>

              {isExpanded && (
                <div style={{ marginTop: '2px', marginBottom: '8px' }}>
                  {doc.sections.map((sec) => {
                    const isSubActive = isActive && activeSectionId === sec.id
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        className={`docs-sidebar-sublink ${isSubActive ? 'active' : ''}`}
                        onClick={() => handleJump(doc.id, sec.id)}
                      >
                        <span style={{ fontSize: '0.72rem', color: 'var(--accent-emerald-light)', fontWeight: 700 }}>•</span>
                        <span className="text-truncate">{sec.navLabel}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </aside>
    </>
  )
}
