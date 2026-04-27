import { useState } from 'react'
import { Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react'
import { useLang } from '@/hooks/useLang'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Button } from '@/components/ui'

type FormState = 'idle' | 'sending' | 'sent'

const SERVICE_OPTIONS_EN = ['Bulk Liquid Transport', 'Flatbed / Lowboy', 'Curtainsider', 'Bulk Tipping', 'Other']
const SERVICE_OPTIONS_AR = ['نقل السوائل السائبة', 'مسطح / منخفض', 'ستارة جانبية', 'قلابة', 'أخرى']

export function ContactPage() {
  const [lang] = useLang()
  const isAr = lang === 'ar'
  const [formState, setFormState] = useState<FormState>('idle')
  useDocumentTitle(isAr ? 'اتصل بنا' : 'Contact', isAr)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormState('sending')
    setTimeout(() => setFormState('sent'), 1200)
  }

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gray-950 py-20 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(245,158,11,0.08),transparent_60%)]" />
        <div className="relative container mx-auto px-6">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            <span className="h-px w-6 bg-amber-400" />
            {isAr ? 'تواصل معنا' : 'Get in Touch'}
          </p>
          <h1 className="mb-4 max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl">
            {isAr ? 'لنبدأ محادثة.' : 'Let\'s start a conversation.'}
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-white/70">
            {isAr
              ? 'سواء كنت تخطط لشحنة جديدة أو تبحث عن شراكة طويلة الأمد — فريقنا جاهز.'
              : 'Whether you\'re planning a new shipment or looking for a long-term partnership — our team is ready.'}
          </p>
        </div>
      </section>

      {/* ── CONTENT ──────────────────────────────────────── */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 lg:grid-cols-5">

            {/* Contact info — 2 cols */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                  {isAr ? 'معلومات الاتصال' : 'Contact Information'}
                </p>
                <div className="space-y-4">
                  {[
                    {
                      icon: MapPin,
                      labelEn: 'Location',
                      labelAr: 'الموقع',
                      valueEn: 'Yanbu Al Sinaiyah, Kingdom of Saudi Arabia',
                      valueAr: 'ينبع الصناعية، المملكة العربية السعودية',
                    },
                    {
                      icon: Mail,
                      labelEn: 'Email',
                      labelAr: 'البريد',
                      valueEn: 'contracts@spco.com.sa',
                      valueAr: 'contracts@spco.com.sa',
                      href: 'mailto:contracts@spco.com.sa',
                    },
                    {
                      icon: Clock,
                      labelEn: 'Operations',
                      labelAr: 'العمليات',
                      valueEn: '24/7 — 365 days a year',
                      valueAr: '24/7 — 365 يوماً في السنة',
                    },
                  ].map(c => (
                    <div key={c.labelEn} className="flex gap-4 rounded-xl border border-gray-200 bg-white p-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white">
                        <c.icon size={16} />
                      </div>
                      <div>
                        <div className="mb-0.5 text-xs font-bold uppercase tracking-wider text-gray-400">
                          {isAr ? c.labelAr : c.labelEn}
                        </div>
                        {c.href
                          ? <a href={c.href} className="font-medium text-blue-700 hover:underline">{isAr ? c.valueAr : c.valueEn}</a>
                          : <div className="font-medium text-gray-700">{isAr ? c.valueAr : c.valueEn}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications strip */}
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-blue-700">
                  {isAr ? 'شهاداتنا' : 'Our Certifications'}
                </p>
                <div className="space-y-2">
                  {['ISO 9001', 'Cybersecurity CCC', 'HSE Policy', 'ADR Hazmat'].map(c => (
                    <div key={c} className="flex items-center gap-2 text-sm text-blue-800">
                      <CheckCircle2 size={13} className="text-blue-600" />
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form — 3 cols */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                {formState === 'sent' ? (
                  <div role="status" aria-live="polite" className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                      <CheckCircle2 size={32} className="text-emerald-600" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-gray-900">
                      {isAr ? 'شكراً — تم الإرسال!' : 'Thank you — message sent!'}
                    </h3>
                    <p className="text-gray-500">
                      {isAr ? 'سيتواصل معك فريقنا خلال 24 ساعة.' : 'Our team will reach out within 24 hours.'}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                        {isAr ? 'أرسل طلبك' : 'Send Your Request'}
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                          {isAr ? 'الاسم الكامل' : 'Full Name'} *
                        </label>
                        <input
                          required
                          type="text"
                          className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                          placeholder={isAr ? 'محمد العبدالله' : 'Mohammed Al-Abdullah'}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                          {isAr ? 'الشركة' : 'Company'} *
                        </label>
                        <input
                          required
                          type="text"
                          className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                          placeholder={isAr ? 'اسم الشركة' : 'Company name'}
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                          {isAr ? 'البريد الإلكتروني' : 'Business Email'} *
                        </label>
                        <input
                          required
                          type="email"
                          className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                          placeholder="name@company.com"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                          {isAr ? 'رقم الجوال' : 'Mobile Number'}
                        </label>
                        <input
                          type="tel"
                          className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                          placeholder="+966 5x xxx xxxx"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        {isAr ? 'نوع الخدمة' : 'Service Type'}
                      </label>
                      <select className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all bg-white">
                        <option value="">{isAr ? 'اختر الخدمة...' : 'Select service...'}</option>
                        {(isAr ? SERVICE_OPTIONS_AR : SERVICE_OPTIONS_EN).map(o => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        {isAr ? 'تفاصيل الطلب' : 'Request Details'} *
                      </label>
                      <textarea
                        required
                        rows={4}
                        className="w-full resize-none rounded-lg border border-gray-200 px-3.5 py-2.5 text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                        placeholder={isAr ? 'اذكر نوع الشحنة، الكمية، المسار المطلوب، وأي متطلبات خاصة...' : 'Describe your cargo type, volume, required route, and any special requirements...'}
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full gap-2.5"
                      disabled={formState === 'sending'}
                      aria-busy={formState === 'sending'}
                    >
                      {formState === 'sending' ? (
                        <>
                          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
                            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                          </svg>
                          {isAr ? 'جاري الإرسال...' : 'Sending...'}
                        </>
                      ) : (
                        <>
                          {isAr ? 'أرسل الطلب' : 'Send Request'}
                          <Send size={16} />
                        </>
                      )}
                    </Button>

                    <p className="text-center text-xs text-gray-400">
                      {isAr ? 'نستجيب خلال يوم عمل واحد.' : 'We respond within one business day.'}
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
