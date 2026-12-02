import { useState, useEffect, useRef } from 'react'

export default function SearchModal({ isOpen, onClose, onSelectItem, searchIndex = [] }) {
  if (!isOpen) return null
  return <SearchModalDialog onClose={onClose} onSelectItem={onSelectItem} searchIndex={searchIndex} />
}

function SearchModalDialog({ onClose, onSelectItem, searchIndex }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 50)
    return () => clearTimeout(timer)
  }, [])

  const filtered =
    query.trim() === ''
      ? searchIndex.slice(0, 8)
      : searchIndex
          .filter(
            (item) =>
              item.title.toLowerCase().includes(query.toLowerCase()) ||
              item.description.toLowerCase().includes(query.toLowerCase()) ||
              item.category.toLowerCase().includes(query.toLowerCase())
          )
          .slice(0, 10)

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1))
    } else if (e.key === 'Enter') {
      if (filtered[selectedIndex]) {
        onSelectItem(filtered[selectedIndex])
        onClose()
      }
    }
  }

  return (
    <div className="search-modal-backdrop" onClick={onClose}>
      <div className="search-modal-card" onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}>
        <div className="search-modal-input-wrapper">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-emerald)' }}>
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="search-modal-input"
            placeholder="Cari bagian materi, konsep OOP, peran Factory Method..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(0)
            }}
          />
          <span className="header-search-shortcut">ESC</span>
        </div>

        <div className="search-modal-results">
          {filtered.length === 0 ? (
            <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Tidak ada hasil untuk &quot;{query}&quot;
            </div>
          ) : (
            filtered.map((item, idx) => (
              <div
                key={`${item.docId}-${item.sectionId || idx}`}
                className={`search-result-item ${selectedIndex === idx ? 'selected' : ''}`}
                onClick={() => {
                  onSelectItem(item)
                  onClose()
                }}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px', gap: '8px' }}>
                  <span className="item-title">{item.title}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--accent-emerald-light)', fontWeight: 600, textTransform: 'uppercase', flexShrink: 0 }}>
                    {item.category}
                  </span>
                </div>
                <span className="item-desc">{item.description}</span>
              </div>
            ))
          )}
        </div>

        <div className="search-modal-footer">
          <div>Gunakan panah ↑ ↓ untuk navigasi, Enter untuk memilih</div>
          <div>Design Pattern • Java</div>
        </div>
      </div>
    </div>
  )
}
