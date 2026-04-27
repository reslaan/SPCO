import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, ArrowLeft, ArrowRight } from 'lucide-react'
import { useLang } from '@/hooks/useLang'
import { cn } from '@/lib/cn'
import type { NavItem } from '@/types'

const NAV_ITEMS: NavItem[] = [
  { label: 'Home',       labelAr: 'الرئيسية',   href: '/'          },
  { label: 'About',      labelAr: 'عن الشركة',   href: '/about'     },
  { label: 'Services',   labelAr: 'الخدمات',    href: '/services'  },
  { label: 'Fleet',      labelAr: 'الأسطول',    href: '/fleet'     },
  { label: 'Compliance', labelAr: 'الامتثال',   href: '/compliance'},
]

export function Navbar() {
  const [lang, setLang] = useLang()
  const [open, setOpen] = useState(false)
  const isAr = lang === 'ar'
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight

  return (
    <>
      {/* Top bar */}
      <div className="hidden border-b border-gray-100 bg-gray-50 text-xs text-gray-500 md:block">
        <div className="container mx-auto flex items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span>{isAr ? 'ينبع الصناعية، المملكة العربية السعودية' : 'Yanbu Al Sinaiyah, Kingdom of Saudi Arabia'}</span>
            <span>{isAr ? 'العمليات على مدار الساعة' : 'Operations 24/7'}</span>
          </div>
          <a href="mailto:contracts@spco.com.sa" className="hover:text-blue-700">
            contracts@spco.com.sa
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 h-[72px] border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="container mx-auto flex h-full items-center justify-between gap-6 px-6">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <img src="/logo.svg" alt="SPCO Logistics" className="h-8 w-auto" />
          </NavLink>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded px-3.5 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-blue-700',
                    isActive && 'font-semibold text-blue-700',
                  )
                }
              >
                {isAr ? item.labelAr : item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Language toggle */}
            <div className="flex items-center rounded-md border border-gray-200 p-0.5 text-xs font-semibold">
              <button
                onClick={() => setLang('en')}
                className={cn('rounded px-2.5 py-1.5 transition-colors', lang === 'en' ? 'bg-blue-700 text-white' : 'text-gray-500 hover:text-gray-700')}
              >
                EN
              </button>
              <button
                onClick={() => setLang('ar')}
                className={cn('rounded px-2.5 py-1.5 transition-colors', lang === 'ar' ? 'bg-blue-700 text-white' : 'text-gray-500 hover:text-gray-700')}
              >
                عربي
              </button>
            </div>

            {/* CTA */}
            <NavLink
              to="/contact"
              className="hidden items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-amber-600 hover:-translate-y-px md:inline-flex"
            >
              {isAr ? 'اتصل بنا' : 'Contact Us'}
              <ArrowIcon size={14} />
            </NavLink>

            {/* Mobile menu toggle */}
            <button
              className="rounded border border-gray-200 p-2 md:hidden"
              onClick={() => setOpen(v => !v)}
              aria-label="Menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <nav className="absolute inset-x-0 top-[72px] z-30 border-b border-gray-100 bg-white px-4 pb-4 md:hidden">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  'block border-b border-gray-100 py-3 text-sm font-medium text-gray-600',
                  isActive && 'text-blue-700 font-semibold',
                )
              }
            >
              {isAr ? item.labelAr : item.label}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-md bg-amber-500 py-2.5 text-sm font-semibold text-white"
          >
            {isAr ? 'اتصل بنا' : 'Contact Us'}
            <ArrowIcon size={14} />
          </NavLink>
        </nav>
      )}
    </>
  )
}
