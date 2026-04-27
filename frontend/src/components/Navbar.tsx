import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, ArrowLeft, ArrowRight } from 'lucide-react'
import { useLang } from '@/hooks/useLang'
import { cn } from '@/lib/cn'
import type { NavItem } from '@/types'

const NAV_ITEMS: NavItem[] = [
  { label: 'Home',       labelAr: 'الرئيسية',  href: '/'          },
  { label: 'About',      labelAr: 'عن الشركة',  href: '/about'     },
  { label: 'Services',   labelAr: 'الخدمات',   href: '/services'  },
  { label: 'Fleet',      labelAr: 'الأسطول',   href: '/fleet'     },
  { label: 'Compliance', labelAr: 'الامتثال',  href: '/compliance'},
]

export function Navbar() {
  const [lang, setLang] = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const isAr = lang === 'ar'
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [lang])

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  // Close drawer on Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      {/* Top bar */}
      <div className="hidden border-b border-gray-100 bg-gray-50/80 text-xs text-gray-500 md:block">
        <div className="container mx-auto flex items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span>{isAr ? 'ينبع الصناعية، المملكة العربية السعودية' : 'Yanbu Al Sinaiyah, Kingdom of Saudi Arabia'}</span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-[pulse-dot_2s_ease-in-out_infinite]" />
              {isAr ? 'العمليات على مدار الساعة' : 'Operations 24/7'}
            </span>
          </div>
          <a href="mailto:contracts@spco.com.sa" className="transition-colors hover:text-blue-700">
            contracts@spco.com.sa
          </a>
        </div>
      </div>

      {/* Header */}
      <header className={cn(
        'sticky top-0 z-40 h-[68px] bg-white/95 backdrop-blur-md transition-all duration-300',
        scrolled
          ? 'border-b border-gray-200 shadow-[0_1px_8px_0_rgb(0,0,0,0.06)]'
          : 'border-b border-gray-100',
      )}>
        <div className="container mx-auto flex h-full items-center justify-between gap-6 px-6">
          {/* Logo */}
          <NavLink to="/" className="shrink-0">
            <img src="/logo.svg" alt="SPCO Logistics" className="h-8 w-auto" />
          </NavLink>

          {/* Desktop nav */}
          <nav className="hidden items-center md:flex">
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3.5 py-2 text-sm font-medium transition-all duration-150',
                    isActive
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900',
                  )
                }
              >
                {isAr ? item.labelAr : item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2.5">
            {/* Segmented language toggle */}
            <div className="flex items-center rounded-lg border border-gray-200 bg-gray-100/60 p-0.5 text-xs font-semibold">
              <button
                onClick={() => setLang('en')}
                className={cn(
                  'rounded-md px-3 py-1.5 transition-all duration-150',
                  lang === 'en'
                    ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200/60'
                    : 'text-gray-400 hover:text-gray-600',
                )}
              >
                EN
              </button>
              <button
                onClick={() => setLang('ar')}
                className={cn(
                  'rounded-md px-3 py-1.5 transition-all duration-150',
                  lang === 'ar'
                    ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200/60'
                    : 'text-gray-400 hover:text-gray-600',
                )}
              >
                عربي
              </button>
            </div>

            {/* CTA */}
            <NavLink
              to="/contact"
              className="hidden items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-800 hover:shadow-md md:inline-flex"
            >
              {isAr ? 'اتصل بنا' : 'Contact Us'}
              <ArrowIcon size={14} />
            </NavLink>

            {/* Mobile toggle */}
            <button
              className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:bg-gray-50 transition-colors md:hidden"
              onClick={() => setOpen(v => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <nav className="absolute inset-x-0 top-[68px] z-30 border-b border-gray-100 bg-white/97 backdrop-blur-md px-4 pb-5 shadow-xl md:hidden">
          <div className="pt-2 space-y-0.5">
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-gray-600 hover:bg-gray-50',
                  )
                }
              >
                {isAr ? item.labelAr : item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 border-t border-gray-100 pt-4">
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white shadow-sm"
            >
              {isAr ? 'اتصل بنا' : 'Contact Us'}
              <ArrowIcon size={14} />
            </NavLink>
          </div>
        </nav>
      )}
    </>
  )
}
