import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { LearningIcon } from './LearningIcon'

const NAV_ITEMS = [
  { to: '/study', label: 'Anki', icon: 'study' },
  { to: '/words', label: '単語一覧', icon: 'reading' },
  { to: '/grammar/list', label: '文法一覧', icon: 'reading' },
  { to: '/stats', label: '統計', icon: 'stats' },
  { to: '/settings', label: '設定', icon: 'settings' },
] as const

/** レスポンシブレイアウト。デスクトップ: 固定サイドバー / モバイル: トップバー + ドロワー */
export function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const title = pathname === '/settings/workload' ? '復習負荷予測'
      : pathname === '/grammar/list' ? '文法一覧'
      : pathname.startsWith('/grammar') ? 'Grammar Anki'
      : pathname.startsWith('/study') ? 'Words Anki' : ''
    document.title = title ? `${title} | Anki Card` : 'Anki Card'
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [drawerOpen])

  return (
    <div className="layout">
      <a className="skip-link" href="#main-content">
        本文へ移動
      </a>
      <div className="app-header">
        <header className="topbar">
          <button
            type="button"
            className="menu-btn"
            onClick={() => setDrawerOpen(!drawerOpen)}
            aria-label={drawerOpen ? 'メニューを閉じる' : 'メニューを開く'}
            aria-expanded={drawerOpen}
          >
            <span aria-hidden="true">☰</span>
          </button>
          <Link className="topbar-title" to="/study" onClick={() => setDrawerOpen(false)}>
            Anki Card
          </Link>
        </header>
        <nav className="deck-navigation" aria-label="学習ページ">
          <NavLink to="/study">Words Anki</NavLink>
          <NavLink to="/grammar">Grammar Anki</NavLink>
        </nav>
      </div>

      {drawerOpen && <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)} aria-hidden="true" />}

      <nav className={`sidebar${drawerOpen ? ' open' : ''}`} aria-label="メインナビゲーション">
        <Link className="sidebar-brand" to="/study" onClick={() => setDrawerOpen(false)}>
          <span className="sidebar-logo" aria-hidden="true">
            <LearningIcon kind="study" size={25} />
          </span>
          <span>
            Anki Card
            <br />
            <small>英単語・英文法</small>
          </span>
        </Link>
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => (isActive || (item.to === '/study' && ['/grammar', '/grammar/progress'].includes(pathname)) ? 'active' : '')}
                onClick={() => setDrawerOpen(false)}
              >
                <span aria-hidden="true" className="nav-icon">
                  <LearningIcon kind={item.icon} size={21} />
                </span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <main className="main" id="main-content" tabIndex={-1}>
        <Suspense fallback={
          <div className="page page-loading" role="status">
            <span className="loading-dot" aria-hidden="true" />
            学習データを読み込んでいます…
          </div>
        }>
          <Outlet />
          {hash === '#study-limits' && <ScrollToLimits />}
        </Suspense>
      </main>
    </div>
  )
}

function ScrollToLimits() {
  useEffect(() => document.getElementById('study-limits')?.scrollIntoView?.(), [])
  return null
}
