import { ArrowLeft, ArrowRight, Truck, FileCheck, MapPin, Clock, Shield, BarChart3 } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useLang } from '@/hooks/useLang'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Button } from '@/components/ui'

const SERVICES = [
  {
    icon: Truck,
    en: 'Bulk Liquid Transport',
    ar: 'نقل السوائل السائبة',
    textEn: 'Specialized tanker fleets for petrochemicals, fuel, and industrial liquids with full hazmat compliance.',
    textAr: 'أساطيل صهاريج متخصصة للبتروكيماويات والوقود والسوائل الصناعية مع الامتثال الكامل للمواد الخطرة.',
  },
  {
    icon: Truck,
    en: 'Dry Bulk & Break-Bulk',
    ar: 'الشحن الجاف والمجزأ',
    textEn: 'Flatbed, curtainsider, and lowboy trailers for oversized industrial cargo and construction materials.',
    textAr: 'مقطورات مسطحة وستارة وعربات منخفضة للبضائع الصناعية كبيرة الحجم ومواد البناء.',
  },
  {
    icon: FileCheck,
    en: 'Document Management',
    ar: 'إدارة الوثائق',
    textEn: 'From waybills to PODs — every document is generated, delivered, and archived in real time.',
    textAr: 'من بوالص الشحن إلى إثباتات التسليم — كل وثيقة تُنشأ وتُسلَّم وتُؤرشف في الوقت الفعلي.',
  },
  {
    icon: MapPin,
    en: 'Route Planning & Control',
    ar: 'تخطيط المسارات والتحكم',
    textEn: 'Pre-planned routes with live dispatch monitoring, driver briefings, and real-time deviation alerts.',
    textAr: 'مسارات مخططة مسبقاً مع مراقبة الإرسال المباشر وإحاطة السائقين وتنبيهات الانحراف الفوري.',
  },
  {
    icon: Clock,
    en: '24/7 Operations',
    ar: 'العمليات على مدار الساعة',
    textEn: 'Round-the-clock dispatch center with dedicated coordinators for every major client account.',
    textAr: 'مركز إرسال يعمل على مدار الساعة مع منسقين مخصصين لكل حساب عميل رئيسي.',
  },
  {
    icon: BarChart3,
    en: 'KPI Reporting',
    ar: 'تقارير مؤشرات الأداء',
    textEn: 'Monthly performance packs with on-time delivery rates, incident logs, and trend analysis.',
    textAr: 'حزم أداء شهرية مع معدلات التسليم في الوقت وسجلات الحوادث وتحليل الاتجاهات.',
  },
]

const SOP_STEPS = [
  {
    num: '01',
    en: 'Upfront Planning',
    ar: 'التخطيط المسبق',
    textEn: 'Route confirmed, driver assigned, paperwork generated — before dispatch.',
    textAr: 'المسار مؤكد، السائق معيّن، الأوراق جاهزة — قبل الإرسال.',
  },
  {
    num: '02',
    en: 'Dispatch Control',
    ar: 'التحكم في الإرسال',
    textEn: 'Live monitoring from origin to destination with deviation alerts.',
    textAr: 'مراقبة مباشرة من المصدر إلى الوجهة مع تنبيهات الانحراف.',
  },
  {
    num: '03',
    en: 'Precise Execution',
    ar: 'التنفيذ الدقيق',
    textEn: 'Drivers follow SOP checklist at loading, transit, and unloading.',
    textAr: 'السائقون يتبعون قائمة مراجعة SOP عند التحميل والعبور والتفريغ.',
  },
  {
    num: '04',
    en: 'Immediate POD',
    ar: 'إثبات التسليم الفوري',
    textEn: 'Proof of Delivery issued and delivered to client within hours of completion.',
    textAr: 'إثبات التسليم يُصدر ويُسلَّم للعميل في غضون ساعات من الإتمام.',
  },
]

export function ServicesPage() {
  const [lang] = useLang()
  const isAr = lang === 'ar'
  const Arrow = isAr ? ArrowLeft : ArrowRight
  useDocumentTitle(isAr ? 'الخدمات' : 'Services', isAr)

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gray-950 py-24 lg:py-32">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(29,78,216,0.15),transparent_60%)]" />
        <div className="relative container mx-auto px-6">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            <span className="h-px w-6 bg-amber-400" />
            {isAr ? 'خدماتنا' : 'Our Services'}
          </p>
          <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {isAr
              ? <><span>أكثر من مجرد شاحنات —</span><br /><span className="text-amber-400">إدارة تشغيلية متكاملة.</span></>
              : <><span>More than trucks —</span><br /><span className="text-amber-400">integrated operational management.</span></>}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-white/70">
            {isAr
              ? 'نقدم منظومة خدمات لوجستية شاملة مصممة خصيصاً للقطاع الصناعي في المملكة.'
              : 'We provide a comprehensive logistics service system designed specifically for the Kingdom\'s industrial sector.'}
          </p>
        </div>
      </section>

      {/* ── COVERAGE: LOCAL + INTERNATIONAL ─────────────── */}
      <section className="bg-white py-24 border-b border-gray-100">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            {isAr ? 'التغطية' : 'Coverage'}
          </p>
          <h2 className="mb-12 max-w-2xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
            {isAr ? 'تغطية شاملة داخل المملكة وامتداد إقليمي.' : 'Comprehensive in-Kingdom coverage with regional reach.'}
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                tag: 'Local Freight',
                titleEn: 'Local Freight',
                titleAr: 'النقل المحلي',
                descEn: 'Comprehensive coverage across all major demand zones in the Kingdom — tailored to industrial and commercial sectors.',
                descAr: 'نوفر تغطية شاملة ومتكاملة لمعظم مناطق الطلب بما يتناسب مع القطاعات الصناعية والتجارية.',
                regions: ['Yanbu', 'Riyadh', 'Jeddah', 'Dammam', 'Jubail'],
              },
              {
                tag: 'International Freight',
                titleEn: 'International Freight',
                titleAr: 'النقل الدولي',
                descEn: 'A regional logistics extension connecting your Kingdom operations to all GCC countries.',
                descAr: 'امتداد لوجستي إقليمي يربط عملياتكم في المملكة بكافة دول مجلس التعاون الخليجي.',
                regions: ['UAE', 'Bahrain', 'Kuwait', 'Qatar', 'Oman'],
              },
            ].map(c => (
              <article key={c.tag} className="rounded-2xl border border-gray-200 bg-gray-50 p-8 transition-colors hover:border-blue-200 hover:bg-white">
                <span className="mb-4 inline-block rounded-full bg-blue-700/8 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                  {c.tag}
                </span>
                <h3 className="mb-3 text-xl font-bold text-gray-900">{isAr ? c.titleAr : c.titleEn}</h3>
                <p className="mb-6 leading-relaxed text-gray-500">{isAr ? c.descAr : c.descEn}</p>
                <div className="flex flex-wrap gap-1.5">
                  {c.regions.map(r => (
                    <span key={r} className="rounded-md bg-white px-2.5 py-1 text-xs font-medium text-gray-500 ring-1 ring-gray-200">
                      {r}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPERATING MODELS ─────────────────────────────── */}
      <section className="bg-gray-50 py-24 border-b border-gray-100">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            {isAr ? 'نماذج التشغيل' : 'Operating Models'}
          </p>
          <h2 className="mb-12 max-w-2xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
            {isAr ? 'نموذجان للتشغيل، يتكيّفان مع احتياجك.' : 'Two operating models, adapted to your needs.'}
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                num: '01',
                titleEn: 'On-Demand',
                titleAr: 'عند الطلب',
                descEn: 'Book and schedule shipments according to your actual operational rhythm and real-time demand. Best for variable, project-driven, or seasonal cargo flows.',
                descAr: 'نمكّن عملاءنا من حجز وجدولة الشحنات بما يتناسب مع طبيعة عملهم واحتياجهم الفعلي.',
                bestForEn: 'Best for: variable demand, seasonal projects, ad-hoc shipments',
                bestForAr: 'الأنسب لـ: الطلب المتغيّر، المشاريع الموسمية، الشحنات الفورية',
              },
              {
                num: '02',
                titleEn: 'Dedicated Fleet',
                titleAr: 'أسطول مخصص',
                descEn: 'A model built for long-term contracts and clients with stable, predictable demand — dedicated trucks, drivers, and KPIs aligned to your operations.',
                descAr: 'نموذج تشغيلي مصمم للمشاريع طويلة الأجل وللعملاء ذوي الطلب الثابت.',
                bestForEn: 'Best for: long-term contracts, factory ramp-ups, dedicated routes',
                bestForAr: 'الأنسب لـ: العقود طويلة الأجل، تشغيل المصانع، المسارات المخصصة',
              },
            ].map(m => (
              <article key={m.num} className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-xl">
                <span className="mb-4 block font-mono text-3xl font-light text-amber-500">{m.num}</span>
                <h3 className="mb-3 text-xl font-bold text-gray-900">{isAr ? m.titleAr : m.titleEn}</h3>
                <p className="mb-5 leading-relaxed text-gray-500">{isAr ? m.descAr : m.descEn}</p>
                <p className="rounded-lg bg-blue-50 px-4 py-3 text-xs font-medium text-blue-700">
                  {isAr ? m.bestForAr : m.bestForEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE CARDS ─────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            {isAr ? 'باقة الخدمات' : 'Service Catalogue'}
          </p>
          <h2 className="mb-12 max-w-2xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
            {isAr ? 'منظومة خدمات متكاملة.' : 'A complete service system.'}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(s => (
              <div key={s.en} className="group rounded-2xl border border-gray-100 bg-gray-50 p-8 transition-all duration-200 hover:border-blue-200 hover:bg-white hover:shadow-xl">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-sm group-hover:bg-blue-800 transition-colors">
                  <s.icon size={20} />
                </div>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{isAr ? s.ar : s.en}</h3>
                <p className="leading-relaxed text-gray-500">{isAr ? s.textAr : s.textEn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOP ──────────────────────────────────────────── */}
      <section className="bg-blue-700 py-24">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            {isAr ? 'الإجراءات التشغيلية' : 'Operating Procedures'}
          </p>
          <h2 className="mb-14 max-w-2xl text-3xl font-bold leading-snug text-white sm:text-4xl">
            {isAr
              ? 'كل رحلة تسير وفق إجراءات قياسية ثابتة.'
              : 'Every trip follows fixed Standard Operating Procedures.'}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SOP_STEPS.map(s => (
              <div key={s.num} className="rounded-xl bg-white/10 p-6 hover:bg-white/15 transition-colors">
                <span className="mb-4 block font-mono text-3xl font-light text-amber-400">{s.num}</span>
                <h3 className="mb-2 font-bold text-white">{isAr ? s.ar : s.en}</h3>
                <p className="text-sm leading-relaxed text-white/70">{isAr ? s.textAr : s.textEn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SAFETY ───────────────────────────────────────── */}
      <section className="bg-white py-24 border-b border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                {isAr ? 'السلامة والامتثال' : 'Safety & Compliance'}
              </p>
              <h2 className="mb-6 text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
                {isAr
                  ? 'سلامة الشحنة هي أولويتنا الأولى.'
                  : 'Cargo safety is our first priority.'}
              </h2>
              <p className="mb-8 leading-relaxed text-gray-500">
                {isAr
                  ? 'جميع سائقينا مدربون ومرخصون. كل مركبة تخضع للصيانة الوقائية المنتظمة ومعايير التفتيش. لا مساومة على السلامة.'
                  : 'All our drivers are trained and licensed. Every vehicle undergoes regular preventive maintenance and inspection standards. No compromise on safety.'}
              </p>
              <div className="flex flex-wrap gap-3">
                {['ISO 9001', 'ADR Compliance', 'HSE Policy', 'Driver Certification'].map(b => (
                  <span key={b} className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                    <Shield size={13} />
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-gray-50 p-10 border border-gray-100">
              <div className="space-y-6">
                {[
                  { value: '100%', labelEn: 'Drivers certified & background-checked', labelAr: '% من السائقين معتمدون ومفحوصو الخلفية' },
                  { value: '0',    labelEn: 'Tolerance for safety violations',        labelAr: 'تسامح مع مخالفات السلامة'              },
                  { value: '24h',  labelEn: 'Max POD turnaround time',                labelAr: 'أقصى وقت لإصدار إثبات التسليم'         },
                ].map(s => (
                  <div key={s.value} className="flex items-center gap-6 rounded-xl border border-gray-200 bg-white p-5">
                    <div className="text-3xl font-bold text-blue-700 min-w-[60px]">{s.value}</div>
                    <div className="text-sm text-gray-500">{isAr ? s.labelAr : s.labelEn}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">
            {isAr ? 'تحدث مع فريقنا التشغيلي.' : 'Speak with our operations team.'}
          </h2>
          <p className="mb-8 text-gray-500">
            {isAr ? 'سنساعدك في تصميم حل لوجستي يناسب احتياجاتك.' : 'We\'ll help you design a logistics solution that fits your needs.'}
          </p>
          <NavLink to="/contact">
            <Button size="lg" variant="primary" className="gap-2.5">
              {isAr ? 'اتصل بنا' : 'Contact Us'}
              <Arrow size={16} />
            </Button>
          </NavLink>
        </div>
      </section>
    </>
  )
}
