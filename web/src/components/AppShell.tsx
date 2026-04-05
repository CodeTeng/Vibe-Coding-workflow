import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { steps } from '../content/workflow'

function SidebarFooter() {
  return (
    <footer className="sidebar__footer">
      <p className="sidebar__footer-line">
        <span className="sidebar__footer-prefix">上游开源模板：</span>
        <a
          href="https://github.com/KhazP/vibe-coding-prompt-template"
          target="_blank"
          rel="noreferrer"
          className="sidebar__footer-link"
        >
          vibe-coding-prompt-template
        </a>
      </p>
      <p className="sidebar__footer-line">
        <span className="sidebar__footer-prefix">本项目 GitHub：</span>
        <a
          href="https://github.com/CodeTeng/Vibe-Coding-workflow"
          target="_blank"
          rel="noreferrer"
          className="sidebar__footer-link"
        >
          CodeTeng/Vibe-Coding-workflow
        </a>
      </p>
      <p className="sidebar__footer-line sidebar__footer-line--author">
        <span className="sidebar__footer-label">本站</span>
        <a
          href="https://www.yuque.com/ambition-bcpii"
          target="_blank"
          rel="noreferrer"
          className="sidebar__footer-author sidebar__footer-author--link"
        >
          木子Teng
        </a>
      </p>
    </footer>
  )
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <NavLink to="/" end className="nav-link" onClick={onNavigate}>
        首页
      </NavLink>
      {steps.map((s) => (
        <NavLink
          key={s.slug}
          to={`/step/${s.slug}`}
          className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
          onClick={onNavigate}
        >
          <span className="nav-link__step">{s.id}</span>
          {s.shortTitle}
        </NavLink>
      ))}
    </>
  )
}

export function AppShell() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className={`app-shell${open ? ' app-shell--drawer-open' : ''}`}>
      <header className="top-bar">
        <button
          type="button"
          className="top-bar__menu"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">{open ? '关闭菜单' : '打开菜单'}</span>
          <span className="top-bar__burger" aria-hidden />
        </button>
        <Link to="/" className="top-bar__brand">
          Vibe Coding 流程（中文）
        </Link>
      </header>

      <div
        className="drawer-backdrop"
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      <aside id="mobile-drawer" className="drawer" aria-hidden={!open}>
        <div className="drawer__inner">
          <p className="drawer__label">步骤导航</p>
          <nav className="drawer__nav" aria-label="步骤">
            <NavLinks onNavigate={() => setOpen(false)} />
          </nav>
          <SidebarFooter />
        </div>
      </aside>

      <aside className="sidebar" aria-label="步骤导航（桌面端）">
        <Link to="/" className="sidebar__brand">
          Vibe Coding
          <span className="sidebar__sub">开发前关键步骤</span>
        </Link>
        <nav className="sidebar__nav" aria-label="步骤">
          <NavLinks />
        </nav>
        <SidebarFooter />
      </aside>

      <main className="main" id="main">
        <Outlet />
      </main>
    </div>
  )
}
