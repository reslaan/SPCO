import { NavLink } from 'react-router-dom'
import { Mail, ArrowUpRight } from 'lucide-react'
import { useLang } from '@/hooks/useLang'

export function Footer() {
  const [lang] = useLang()
  const isAr = lang === 'ar'

  return (
    <footer className="bg-gray-950 pt-16 pb-6 text-sm text-gray-400">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <img src="/logo-white.svg" alt="SPCO Logistics" className="h-8 mb-5 opacity-90" />
            <p className="text-white/80 font-medium mb-3 leading-snug">
              {isAr ? 'أسطول نقل منضبط.' : 'A disciplined transport fleet.'}
            </p>
            <p className="text-gray-500 leading-relaxed text-xs">
              {isAr ? 'ينبع الصناعية، المملكة العربية السعودية' : 'Yanbu Al Sinaiyah, Kingdom of Saudi Arabia'}
            </p>
            <a
              href="mailto:contracts@spco.com.sa"
              className="mt-4 inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <Mail size={13} />
              contracts@spco.com.sa
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-gray-500">
              {isAr ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-3">
              {[
                ['/about',      'About SPCO',   'عن سبكو'      ],
                ['/services',   'Services',     'الخدمات'       ],
                ['/fleet',      'Fleet',        'الأسطول'       ],
                ['/compliance', 'Compliance',   'الامتثال'      ],
              ].map(([href, en, ar]) => (
                <li key={href}>
                  <NavLink
                    to={href}
                    className="group inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
                  >
                    {isAr ? ar : en}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Portals */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-gray-500">
              {isAr ? 'البوابات' : 'Portals'}
            </h4>
            <ul className="space-y-3">
              {[
                ['/contact', 'Contact Us',            'اتصل بنا'         ],
                ['#',        'Supplier Registration', 'تسجيل المورد'     ],
                ['#',        'Download 2026 Profile', 'تحميل ملف 2026'   ],
                ['#',        'Client Portal',         'بوابة العميل'     ],
              ].map(([href, en, ar]) => (
                <li key={en}>
                  <NavLink
                    to={href}
                    className="group inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
                  >
                    {isAr ? ar : en}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact mini-form */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-gray-500">
              {isAr ? 'تواصل معنا' : 'Quick Inquiry'}
            </h4>
            <form
              className="flex flex-col gap-2"
              onSubmit={e => {
                e.preventDefault()
                const btn = (e.currentTarget as HTMLFormElement).querySelector('button')!
                btn.textContent = isAr ? 'شكراً — سنرد قريباً' : "Thank you — we'll reply shortly"
                btn.disabled = true
              }}
            >
              <input
                required
                type="text"
                placeholder={isAr ? 'الاسم الكامل' : 'Full name'}
                className="rounded-lg border border-gray-800 bg-gray-900 px-3.5 py-2.5 text-gray-200 placeholder:text-gray-600 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600/30 transition-colors text-xs"
              />
              <input
                required
                type="email"
                placeholder={isAr ? 'البريد الإلكتروني' : 'Business email'}
                className="rounded-lg border border-gray-800 bg-gray-900 px-3.5 py-2.5 text-gray-200 placeholder:text-gray-600 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600/30 transition-colors text-xs"
              />
              <button
                type="submit"
                className="mt-1 rounded-lg bg-blue-700 py-2.5 text-xs font-semibold text-white transition-all hover:bg-blue-600 active:scale-[0.98]"
              >
                {isAr ? 'أرسل الاستفسار' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-800/60 pt-6 text-xs text-gray-600">
          <span>
            © {new Date().getFullYear()} SPCO Logistics.{' '}
            {isAr ? 'عضو في شركة الإجراءات الذكية.' : 'Member of Smart Procedure Business Services LLC.'}
          </span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gray-300 transition-colors">{isAr ? 'الخصوصية' : 'Privacy'}</a>
            <a href="#" className="hover:text-gray-300 transition-colors">{isAr ? 'الشروط' : 'Terms'}</a>
            <span className="text-gray-700">CR · 4700123456</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
