import { NavLink } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { useLang } from '@/hooks/useLang'

export function Footer() {
  const [lang] = useLang()
  const isAr = lang === 'ar'

  return (
    <footer className="border-t border-gray-200 bg-gray-50 pt-16 pb-6 text-sm text-gray-500">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {/* Brand */}
          <div>
            <img src="/logo.svg" alt="SPCO Logistics" className="h-8 mb-4" />
            <p className="text-blue-700 font-semibold mb-3">{isAr ? 'أسطول نقل منضبط.' : 'A disciplined transport fleet.'}</p>
            <p className="leading-relaxed">
              {isAr ? 'ينبع الصناعية، المملكة العربية السعودية' : 'Yanbu Al Sinaiyah, Kingdom of Saudi Arabia'}
            </p>
            <a href="mailto:contracts@spco.com.sa" className="mt-3 inline-flex items-center gap-2 font-medium text-gray-700 hover:text-blue-700 transition-colors">
              <Mail size={14} />
              contracts@spco.com.sa
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-800">
              {isAr ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-2.5">
              {[
                ['/about',      'About SPCO',          'عن سبكو'],
                ['/services',   'Land Freight',         'النقل البري'],
                ['/fleet',      'Fleet',                'الأسطول'],
                ['/compliance', 'Compliance',           'الامتثال'],
              ].map(([href, en, ar]) => (
                <li key={href}>
                  <NavLink to={href} className="hover:text-blue-700 transition-colors">
                    {isAr ? ar : en}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Portals */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-800">
              {isAr ? 'البوابات' : 'Portals'}
            </h4>
            <ul className="space-y-2.5">
              {[
                ['/contact',    'Contact Us',           'اتصل بنا'],
                ['#',           'Supplier Registration','تسجيل المورد'],
                ['#',           'Download 2026 Profile','تحميل ملف 2026'],
                ['#',           'Client Portal',        'بوابة العميل'],
              ].map(([href, en, ar]) => (
                <li key={en}>
                  <NavLink to={href} className="hover:text-blue-700 transition-colors">
                    {isAr ? ar : en}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact mini-form */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-800">
              {isAr ? 'تواصل معنا' : 'Get in Touch'}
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
              <input required type="text" placeholder={isAr ? 'الاسم الكامل' : 'Full name'} className="rounded-md border border-gray-200 bg-white px-3 py-2 text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/30" />
              <input required type="email" placeholder={isAr ? 'البريد الإلكتروني' : 'Business email'} className="rounded-md border border-gray-200 bg-white px-3 py-2 text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/30" />
              <button type="submit" className="mt-1 rounded-md bg-blue-700 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800">
                {isAr ? 'أرسل الاستفسار' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-6 text-xs text-gray-400">
          <span>© {new Date().getFullYear()} SPCO Logistics. {isAr ? 'عضو في شركة الإجراءات الذكية.' : 'Member of Smart Procedure Business Services LLC.'}</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-blue-700">{isAr ? 'الخصوصية' : 'Privacy'}</a>
            <a href="#" className="hover:text-blue-700">{isAr ? 'الشروط' : 'Terms'}</a>
            <span>CR · 4700123456</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
