import { ArrowLeft, ArrowRight, ArrowDown, CheckCircle2 } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useLang } from '@/hooks/useLang'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Button } from '@/components/ui'
import { Reveal } from '@/components/Reveal'

const SOP_STEPS = [
  { num: '01', en: 'Upfront planning',  ar: 'تخطيط مسبق'      },
  { num: '02', en: 'Dispatch control',  ar: 'تحكّم في الإرسال' },
  { num: '03', en: 'Precise execution', ar: 'تنفيذ دقيق'       },
  { num: '04', en: 'Immediate POD',     ar: 'إثبات تسليم فوري' },
]

const PARTNERS = ['ARAMCO','SABIC','MA\'ADEN','YANSAB','PETROKEMYA','SIPCHEM','SALIC','ROYAL COMM.','NADEC','ALMARAI']

const TRUST_BADGES = [
  { en: 'ISO 9001 Certified', ar: 'معتمد ISO 9001' },
  { en: 'ADR Hazmat',         ar: 'ADR بضائع خطرة' },
  { en: '24/7 Operations',    ar: 'عمليات 24/7'    },
  { en: '14+ Years',          ar: '+14 سنة خبرة'  },
]

export function HomePage() {
  const [lang] = useLang()
  const isAr = lang === 'ar'
  const Arrow = isAr ? ArrowLeft : ArrowRight
  useDocumentTitle(isAr ? 'الرئيسية' : 'Home', isAr)

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-[94vh] flex items-center overflow-hidden bg-gray-950">
        {/* Background */}
        <div className="absolute inset-0">
          <img src="/hero-trucks.png" alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-950/80 to-gray-950/95" />
        </div>

        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_55%_45%,#000_20%,transparent_72%)]" />

        {/* Radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_40%,rgba(29,78,216,0.12),transparent)]" />

        <div className="relative z-10 container mx-auto px-6 py-28">
          {/* Kicker */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-[pulse-dot_2s_ease-in-out_infinite]" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-400/90">
              {isAr ? 'سبكو للخدمات اللوجستية · المملكة العربية السعودية' : 'SPCO Logistics · Kingdom of Saudi Arabia'}
            </span>
          </div>

          {/* Headline */}
          <h1 className="mb-6 max-w-4xl text-[2.4rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            {isAr
              ? <><span className="text-white">أسطول نقلٍ منضبط</span><br /><span className="text-amber-400">لضمان استمرارية عملياتك.</span></>
              : <><span className="text-white">A disciplined</span><br /><span className="text-white">transport fleet</span><br /><span className="text-amber-400">for your operations.</span></>}
          </h1>

          {/* Description */}
          <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/60">
            {isAr
              ? 'ننقل صناعة المملكة بتخطيطٍ قبل الوعد، وتوثيقٍ قبل الإرسال، ومساءلةٍ عند كل كيلومتر.'
              : 'We move the Kingdom\'s industry with planning before promise, documentation before dispatch, and accountability at every kilometre.'}
          </p>

          {/* Trust badges */}
          <div className="mb-10 flex flex-wrap gap-x-5 gap-y-2">
            {TRUST_BADGES.map(b => (
              <span key={b.en} className="flex items-center gap-1.5 text-xs text-white/50">
                <span className="h-1 w-1 rounded-full bg-amber-400/60" />
                {isAr ? b.ar : b.en}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <NavLink to="/contact">
              <Button size="lg" variant="primary" className="gap-2.5 shadow-lg shadow-amber-500/20">
                {isAr ? 'اتصل بنا' : 'Contact Us'}
                <Arrow size={16} />
              </Button>
            </NavLink>
            <NavLink to="/services">
              <Button
                size="lg"
                variant="ghost"
                className="border-white/30 text-white/85 hover:bg-white/10 hover:border-white/50 hover:text-white"
              >
                {isAr ? 'استكشف خدماتنا' : 'Explore our services'}
              </Button>
            </NavLink>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-[10px] font-medium uppercase tracking-widest">{isAr ? 'تصفح' : 'Scroll'}</span>
          <ArrowDown size={12} className="animate-bounce" />
        </div>
      </section>

      {/* ── APPROACH ─────────────────────────────────────── */}
      <section className="bg-white py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            {isAr ? 'نهجنا' : 'Our Approach'}
          </p>
          <h2 className="mb-4 max-w-3xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl lg:text-5xl">
            {isAr
              ? <>لا يقتصر دورنا على توفير الشاحنات، بل نقدّم <em className="not-italic text-blue-700">إدارةً تشغيليةً متكاملة.</em></>
              : <>Beyond trucks — <em className="not-italic text-blue-700">integrated operational management</em> that keeps cargo and docs in sync.</>}
          </h2>
          <p className="mb-16 max-w-2xl text-base text-gray-400 leading-relaxed">
            {isAr
              ? 'كل شحنة تُدار بإجراءات موثقة — لا ارتجال، لا مفاجآت.'
              : 'Every shipment managed with documented procedures — no improvisation, no surprises.'}
          </p>

          {/* Pillar cards */}
          <Reveal className="mb-16 grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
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
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M7 9h10M7 13h6M7 17h4"/>
                  </svg>
                ),
                titleEn: 'Documentation without surprises',
                titleAr: 'توثيق بلا مفاجآت',
                textEn: 'We enable procurement teams to close their financial cycle on time — accurate documents, delivered without delays.',
                textAr: 'نُمكّن إدارات المشتريات من إغلاق دورتهم المالية في وقتها — وثائق دقيقة دون تأخير.',
              },
            ].map(p => (
              <div
                key={p.titleEn}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/6"
              >
                {/* Left accent */}
                <div className="absolute inset-y-0 start-0 w-0.5 rounded-full bg-blue-700 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-md group-hover:shadow-blue-700/20">
                  {p.icon}
                </div>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{isAr ? p.titleAr : p.titleEn}</h3>
                <p className="leading-relaxed text-gray-500 text-[15px]">{isAr ? p.textAr : p.textEn}</p>
              </div>
            ))}
          </Reveal>

          {/* SOP Band */}
          <Reveal as="div" delay={100} className="rounded-2xl bg-blue-700 px-8 py-10 text-white">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
              {isAr ? 'الإجراءات التشغيلية القياسية' : 'Standard Operating Procedures'}
            </p>
            <p className="mb-8 max-w-2xl text-base leading-relaxed text-white/75">
              {isAr
                ? <>تُدار كلُّ رحلة وفق <strong className="text-white font-semibold">SOP ثابتة</strong> — أربع مراحل مقاسة، تختتم بإصدار فوري لـ<strong className="text-white font-semibold">إثبات التسليم (POD)</strong>.</>
                : <>Every trip runs under fixed <strong className="text-white font-semibold">SOPs</strong> — four measured stages, closing with immediate <strong className="text-white font-semibold">Proof of Delivery (POD)</strong>.</>}
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SOP_STEPS.map(s => (
                <div key={s.num} className="group rounded-xl bg-white/8 p-5 ring-1 ring-white/10 transition-all duration-200 hover:bg-white/14 hover:ring-white/20">
                  <span className="mb-3 block font-mono text-2xl font-bold text-amber-400">{s.num}</span>
                  <span className="text-sm font-semibold leading-snug">{isAr ? s.ar : s.en}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 divide-x divide-y divide-gray-800 sm:grid-cols-4 sm:divide-y-0">
            {[
              { value: '500+', labelEn: 'Trips per month',   labelAr: 'رحلة شهرياً'        },
              { value: '99%',  labelEn: 'On-time delivery',  labelAr: 'التسليم في الوقت'    },
              { value: '24/7', labelEn: 'Operations',        labelAr: 'تشغيل مستمر'         },
              { value: '10+',  labelEn: 'Partner companies', labelAr: 'شركة شريكة'          },
            ].map(s => (
              <div key={s.value} className="px-8 py-10 text-center">
                <div className="text-4xl font-bold text-white sm:text-5xl">{s.value}</div>
                <div className="mt-2 text-sm text-gray-500">{isAr ? s.labelAr : s.labelEn}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNERS MARQUEE ─────────────────────────────── */}
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="container mx-auto px-6 mb-8">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
            {isAr ? 'يثقون بنا · شركاء النجاح' : 'Trusted by · Success Partners'}
          </p>
        </div>
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 start-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />
          <div className="group overflow-hidden">
            <div className="flex animate-[marquee_35s_linear_infinite] gap-4 whitespace-nowrap group-hover:[animation-play-state:paused]">
              {[...PARTNERS, ...PARTNERS].map((name, i) => (
                <div
                  key={i}
                  className="flex h-12 min-w-[148px] items-center justify-center rounded-xl border border-gray-100 bg-gray-50/80 px-5 text-[11px] font-bold tracking-widest text-gray-400 transition-colors hover:border-blue-100 hover:bg-blue-50/40 hover:text-blue-600"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gray-900 px-8 py-20 text-center sm:px-16">
            {/* Decorative glows */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(245,158,11,0.12),transparent_58%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_80%,rgba(29,78,216,0.1),transparent_55%)]" />
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            <div className="relative z-10">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                {isAr ? 'الخطوة التالية' : 'Next Step'}
              </p>
              <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight">
                {isAr
                  ? <>عهد إلينا بمسارك، ونحن نضمن <span className="text-amber-400">تنفيذه بدقة.</span></>
                  : <>Entrust us with your route,<br className="hidden sm:block" /> and we guarantee its <span className="text-amber-400">precise delivery.</span></>}
              </h2>

              {/* Certification badges */}
              <div className="mt-2 mb-10 flex flex-wrap justify-center gap-4">
                {['ISO 9001', 'Cybersecurity CCC', 'HSE Policy', '24/7 Operations'].map(b => (
                  <span key={b} className="inline-flex items-center gap-1.5 text-sm text-white/50">
                    <CheckCircle2 size={13} className="text-amber-400/70" /> {b}
                  </span>
                ))}
              </div>

              <NavLink to="/contact">
                <Button size="lg" variant="primary" className="gap-2.5 shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30">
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
