import { useState, useEffect, useMemo } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import DocViewer from './components/DocViewer'
import SearchModal from './components/SearchModal'
import { introDoc, patternDocs } from './data/designPatternsData'

export default function App() {
  const [activeDocId, setActiveDocId] = useState('pengenalan')
  const [activeSectionId, setActiveSectionId] = useState('')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('dp-docs-theme') || 'dark'
    } catch {
      return 'dark'
    }
  })

  const allDocs = useMemo(() => [introDoc, ...patternDocs], [])
  const currentDoc = useMemo(
    () => allDocs.find((d) => d.id === activeDocId) || introDoc,
    [activeDocId, allDocs]
  )

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
    try {
      localStorage.setItem('dp-docs-theme', theme)
    } catch {
      // Ignore storage failures
    }
  }, [theme])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Scroll-spy for left sidebar section highlighting
  useEffect(() => {
    const sections = currentDoc.sections || []
    if (sections.length === 0) {
      setActiveSectionId('')
      return
    }

    const updateActiveSection = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
      if (nearBottom) {
        setActiveSectionId(sections[sections.length - 1].id)
        return
      }

      const threshold = 130
      let currentId = sections[0].id
      for (const sec of sections) {
        const el = document.getElementById(sec.id)
        if (el && el.getBoundingClientRect().top <= threshold) {
          currentId = sec.id
        }
      }
      setActiveSectionId(currentId)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [currentDoc])

  const scrollToElementId = (sectionId) => {
    if (!sectionId) return
    const attemptScroll = (retries = 6) => {
      const el = document.getElementById(sectionId)
      if (el) {
        const yOffset = -72
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset
        window.scrollTo({ top: y, behavior: 'smooth' })
        setActiveSectionId(sectionId)
      } else if (retries > 0) {
        requestAnimationFrame(() => attemptScroll(retries - 1))
      }
    }
    requestAnimationFrame(() => attemptScroll())
  }

  const handleSelectDoc = (docId) => {
    setActiveDocId(docId)
    const targetDoc = allDocs.find((d) => d.id === docId)
    setActiveSectionId(targetDoc?.sections?.[0]?.id || '')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleJumpToSection = (docId, sectionId) => {
    if (activeDocId !== docId) {
      setActiveDocId(docId)
      setActiveSectionId(sectionId)
      setTimeout(() => scrollToElementId(sectionId), 60)
    } else {
      scrollToElementId(sectionId)
    }
  }

  const searchIndex = useMemo(() => {
    return allDocs.flatMap((doc) => {
      const catLabel = doc.id === 'pengenalan' ? 'Pengantar' : doc.title
      const topEntry = {
        docId: doc.id,
        title: doc.title,
        category: doc.id === 'pengenalan' ? 'Pengantar' : 'Creational Pattern',
        description: doc.subtitle,
      }
      const sectionEntries = doc.sections.flatMap((s) => {
        const base = {
          docId: doc.id,
          sectionId: s.id,
          title: s.title,
          category: catLabel,
          description: `Bagian ${doc.title} — ${s.navLabel || s.title}`,
        }
        const subs = (s.subsections || []).map((sub) => ({
          docId: doc.id,
          sectionId: sub.id,
          title: sub.title,
          category: catLabel,
          description: `Sub-bagian penjelasan ${doc.title}`,
        }))
        return [base, ...subs]
      })
      return [topEntry, ...sectionEntries]
    })
  }, [allDocs])

  const handleSearchSelect = (item) => {
    if (item.sectionId) {
      handleJumpToSection(item.docId, item.sectionId)
    } else {
      handleSelectDoc(item.docId)
    }
  }

  return (
    <div className="app-shell">
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onGoHome={() => handleSelectDoc('pengenalan')}
      />

      <div className="docs-layout-container">
        <Sidebar
          activeDocId={activeDocId}
          activeSectionId={activeSectionId}
          onSelectDoc={handleSelectDoc}
          onJumpToSection={handleJumpToSection}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          patternDocs={patternDocs}
        />

        <DocViewer
          activeDocId={activeDocId}
          allDocs={allDocs}
          onSelectDoc={handleSelectDoc}
          onJumpToSection={handleJumpToSection}
        />
      </div>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectItem={handleSearchSelect}
        searchIndex={searchIndex}
      />
    </div>
  )
}
