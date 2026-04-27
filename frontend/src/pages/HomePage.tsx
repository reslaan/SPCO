import { ArrowLeft, ArrowRight, ArrowDown, CheckCircle2 } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useLang } from '@/hooks/useLang'
import { Button } from '@/components/ui'

const SOP_STEPS = [
  { num: '01', en: 'Upfront planning',  ar: 'تخطيط مسبق'       },
  { num: '02', en: 'Dispatch control',  ar: 'تحكّم في الإرسال'  },
  { num: '03', en: 'Precise execution', ar: 'تنفيذ دقيق'        },
  { num: '04', en: 'Immediate POD',     ar: 'إثبات تسليم فوري'  },
]

const PARTNERS = ['ARAMCO','SABIC','MA\'ADEN','YANSAB','PETROKEMYA','SIPCHEM','SALIC','ROYAL COMM.','NADEC','ALMARAI']

export function HomePage() {
  const [lang] = useLang()
  const isAr = lang === 'ar'
  const Arrow = isAr ? ArrowLeft : ArrowRight

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gray-950">
        {/* Background image */}
        <div className="absolute inset-0">
          <img src="/hero-trucks.png" alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/60 via-gray-950/50 to-gray-950/90" />
        </div>

        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_60%_40%,#000_30%,transparent_75%)]" />

        <div className="relative z-10 container mx-auto px-6 py-24">
          <p className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
            <span className="h-px w-6 bg-amber-400" />
            {isAr ? 'سبكو للخدمات اللوجستية · المملكة العربية السعودية' : 'SPCO Logistics · Kingdom of Saudi Arabia'}
          </p>

          <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            {isAr
              ? <><span>أسطول نقلٍ منضبط</span><br /><span className="text-amber-400">لضمان استمرارية عملياتك.</span></>
              : <><span>A disciplined transport fleet</span><br /><span className="text-amber-400">to safeguard your operations.</span></>}
          </h1>

          <p className="mb-10 max-w-xl text-lg leading-relaxed text-white/70">
            {isAr
              ? 'ننقل صناعة المملكة بتخطيطٍ قبل الوعد، وتوثيقٍ قبل الإرسال، ومساءلةٍ عند كل كيلومتر.'
              : 'We move the Kingdom\'s industry with planning before promise, documentation before dispatch, and accountability at every kilometre.'}
          </p>

          <div className="flex flex-wrap gap-3">
            <NavLink to="/contact">
              <Button size="lg" variant="primary" className="gap-2.5">
                {isAr ? 'اتصل بنا' : 'Contact Us'}
                <Arrow size={16} />
              </Button>
            </NavLink>
            <NavLink to="/services">
              <Button size="lg" variant="ghost" className="border-white/20 text-white hover:bg-white/10 hover:border-white/40">
                {isAr ? 'استكشف خدماتنا' : 'Explore our services'}
              </Button>
            </NavLink>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs">
          <span>{isAr ? 'تصفح' : 'Scroll'}</span>
          <ArrowDown size={14} className="animate-bounce" />
        </div>
      </section>

      {/* ── APPROACH ─────────────────────────────────────── */}
      <section className="bg-white py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            {isAr ? 'نهجنا' : 'Our Approach'}
          </p>

          <h2 className="mb-14 max-w-3xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl lg:text-5xl">
            {isAr
              ? <>لا يقتصر دورنا على توفير الشاحنات، بل نقدّم <em className="not-italic text-blue-700">إدارةً تشغيليةً متكاملة.</em></>
              : <>Beyond trucks — <em className="not-italic text-blue-700">integrated operational management</em> that keeps cargo and docs in sync.</>}
          </h2>

          {/* Pillar cards */}
          <div className="mb-16 grid gap-5 sm:grid-cols-2">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <path d="M3 12h4l3-9 4 18 3-9h4"/>
                  </svg>
                ),
                titleEn: 'Continuity of your business',
                titleAr: 'استمرارية أعمالك',
                textEn: 'We ensure a steady supply flow into factories and projects, so production lines never wait on logistics.',
                textAr: 'نضمن تدفّق الإمدادات المستمر للمصانع والمشاريع، بحيث لا تتوقف خطوط الإنتاج.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <rect x="3" y="4" width="18" height="16" rx="1"/><path d="M7 9h10M7 13h6M7 17h4"/>
                  </svg>
                ),
                titleEn: 'Documentation without surprises',
                titleAr: 'توثيق بلا مفاجآت',
                textEn: 'We enable procurement teams to close their financial cycle on time — accurate documents, delivered without delays.',
                textAr: 'نُمكّن إدارات المشتريات من إغلاق دورتهم المالية في وقتها — وثائق دقيقة دون تأخير.',
              },
            ].map(p => (
              <div key={p.titleEn} className="group rounded-2xl border border-gray-100 bg-gray-50 p-8 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/40 hover:shadow-lg">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-sm">
                  {p.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">{isAr ? p.titleAr : p.titleEn}</h3>
                <p className="leading-relaxed text-gray-500">{isAr ? p.textAr : p.textEn}</p>
              </div>
            ))}
          </div>

          {/* SOP Band */}
          <div className="rounded-2xl bg-blue-700 px-8 py-10 text-white">
            <p className="mb-8 max-w-2xl text-base leading-relaxed text-white/85">
              {isAr
                ? <>تُدار كلُّ رحلة وفق <strong className="text-white">إجراءات قياسية ثابتة (SOP)</strong> — أربع مراحل تُقاس وتُوثَّق، وتُختتم بإصدار فوري لإثبات التسليم (POD).</>
                : <>Every trip runs under fixed <strong className="text-white">Standard Operating Procedures (SOP)</strong> — four stages, measured end-to-end, closing with immediate Proof of Delivery (POD).</>}
            </p>
            <div className="grid grid-cols-2 gap-px rounded-xl bg-white/10 overflow-hidden sm:grid-cols-4">
              {SOP_STEPS.map(s => (
                <div key={s.num} className="flex flex-col gap-1 bg-white/5 px-5 py-4 hover:bg-white/10 transition-colors">
                  <span className="font-mono text-2xl font-light text-amber-400">{s.num}</span>
                  <span className="text-sm font-semibold">{isAr ? s.ar : s.en}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="border-y border-gray-100 bg-gray-50 py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 gap-8 text-center sm:grid-cols-4">
            {[
              { value: '500+', labelEn: 'Trips per month',  labelAr: 'رحلة شهرياً' },
              { value: '99%',  labelEn: 'On-time delivery', labelAr: 'التسليم في الوقت' },
              { value: '24/7', labelEn: 'Operations',       labelAr: 'تشغيل مستمر' },
              { value: '10+',  labelEn: 'Partner companies', labelAr: 'شركة شريكة' },
            ].map(s => (
              <div key={s.value}>
                <div className="text-4xl font-bold text-blue-700 sm:text-5xl">{s.value}</div>
                <div className="mt-2 text-sm text-gray-500">{isAr ? s.labelAr : s.labelEn}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNERS MARQUEE ─────────────────────────────── */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6 mb-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
            {isAr ? 'يثقون بنا · شركاء النجاح' : 'Trusted by · Success Partners'}
          </p>
        </div>
        <div className="overflow-hidden">
          <div className="flex animate-[marquee_30s_linear_infinite] gap-6 whitespace-nowrap">
            {[...PARTNERS, ...PARTNERS].map((name, i) => (
              <div key={i} className="flex h-14 min-w-[160px] items-center justify-center rounded-xl border border-gray-100 bg-gray-50 px-6 text-sm font-bold tracking-widest text-gray-400">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gray-900 px-8 py-16 text-center sm:px-16">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(245,158,11,0.15),transparent_60%)]" />
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />

            <div className="relative z-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                {isAr ? 'الخطوة التالية' : 'Next Step'}
              </p>
              <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                {isAr
                  ? <>عهد إلينا بمسارك، ونحن نضمن <span className="text-amber-400">تنفيذه بدقة.</span></>
                  : <>Entrust us with your route, and we will guarantee its <span className="text-amber-400">delivery with precision.</span></>}
              </h2>
              <div className="mt-2 mb-8 flex flex-wrap justify-center gap-3 text-sm text-white/60">
                {['ISO 9001', 'Cybersecurity CCC', 'HSE Policy', '24/7 Operations'].map(b => (
                  <span key={b} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-amber-400" /> {b}
                  </span>
                ))}
              </div>
              <NavLink to="/contact">
                <Button size="lg" variant="primary" className="gap-2.5 shadow-lg">
                  {isAr ? 'اتصل بنا' : 'Contact Us'}
                  <Arrow size={16} />
                </Button>
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
