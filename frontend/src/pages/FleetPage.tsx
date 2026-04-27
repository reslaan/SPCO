import { ArrowLeft, ArrowRight, CheckCircle2, Wrench, Activity } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useLang } from '@/hooks/useLang'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Button } from '@/components/ui'

const FLEET_TYPES = [
  {
    code: 'TK',
    en: 'Tanker Trucks',
    ar: 'شاحنات الصهاريج',
    descEn: 'Stainless steel and lined tankers for petrochemicals, acids, solvents, and food-grade liquids. Capacities from 20,000L to 40,000L.',
    descAr: 'صهاريج فولاذية وخطية للبتروكيماويات والأحماض والمذيبات والسوائل الغذائية. سعات من 20,000 إلى 40,000 لتر.',
    specs: ['20,000–40,000L', 'ADR Compliant', 'Steam Heating', 'GPS Tracked'],
    units: '40+',
  },
  {
    code: 'FB',
    en: 'Flatbed Trailers',
    ar: 'مقطورات مسطحة',
    descEn: 'Heavy-duty flatbeds and lowboys for oversized cargo, steel structures, and construction equipment.',
    descAr: 'مقطورات مسطحة وعربات منخفضة ثقيلة للبضائع كبيرة الحجم والهياكل الفولاذية ومعدات البناء.',
    specs: ['Up to 60t payload', 'Extendable decks', 'Lashing certified', 'Escort capable'],
    units: '30+',
  },
  {
    code: 'CS',
    en: 'Curtainsider Trailers',
    ar: 'مقطورات الستارة',
    descEn: 'Side-loading curtainsiders for palletized goods, packaged chemicals, and weather-sensitive cargo.',
    descAr: 'مقطورات ذات تحميل جانبي للبضائع المرصوصة على منصات والكيماويات المعبأة والبضائع الحساسة للطقس.',
    specs: ['13.6m standard', 'Side + rear loading', 'Pallet-optimized', 'Temperature logs'],
    units: '20+',
  },
  {
    code: 'BK',
    en: 'Bulk Tipping Trucks',
    ar: 'شاحنات القلابة',
    descEn: 'Pneumatic and gravity-discharge bulk transporters for granular materials, powder chemicals, and aggregate.',
    descAr: 'ناقلات البضائع السائبة بالتفريغ الهوائي والجاذبية للمواد الحبيبية والكيماويات المسحوقة والركام.',
    specs: ['Pneumatic discharge', 'Up to 30t payload', 'Sealed compartments', 'Dust control'],
    units: '15+',
  },
]

const MAINTENANCE = [
  { en: 'Preventive maintenance every 10,000km', ar: 'صيانة وقائية كل 10,000 كيلومتر' },
  { en: 'In-house workshop with certified technicians', ar: 'ورشة داخلية مع فنيين معتمدين' },
  { en: 'Tyre management program', ar: 'برنامج إدارة الإطارات' },
  { en: 'Annual third-party inspection', ar: 'فحص سنوي من طرف ثالث' },
  { en: 'Full service history for every unit', ar: 'سجل خدمة كامل لكل وحدة' },
  { en: 'Roadside assist < 2h response', ar: 'مساعدة على الطريق < ساعتين' },
]

export function FleetPage() {
  const [lang] = useLang()
  const isAr = lang === 'ar'
  const Arrow = isAr ? ArrowLeft : ArrowRight
  useDocumentTitle(isAr ? 'الأسطول' : 'Fleet', isAr)

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gray-950 py-24 lg:py-32">
        <div className="absolute inset-0">
          <img src="/hero-trucks.png" alt="" className="h-full w-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/90 to-gray-950/70" />
        </div>
        <div className="relative container mx-auto px-6">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            <span className="h-px w-6 bg-amber-400" />
            {isAr ? 'أسطولنا' : 'Our Fleet'}
          </p>
          <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {isAr
              ? <><span>أسطول مُصمَّم</span><br /><span className="text-amber-400">للصناعة الثقيلة.</span></>
              : <><span>A fleet engineered</span><br /><span className="text-amber-400">for heavy industry.</span></>}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-white/70">
            {isAr
              ? '100+ وحدة من الشاحنات والمقطورات المتخصصة، جاهزة لأصعب متطلبات النقل الصناعي.'
              : '100+ specialized trucks and trailers, ready for the most demanding industrial transport requirements.'}
          </p>
        </div>
      </section>

      {/* ── FLEET TYPES ──────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            {isAr ? 'تصنيفات الأسطول' : 'Fleet Categories'}
          </p>
          <h2 className="mb-14 max-w-2xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
            {isAr
              ? 'الأداة المناسبة لكل شحنة.'
              : 'The right tool for every cargo.'}
          </h2>

          <div className="grid gap-6 lg:grid-cols-2">
            {FLEET_TYPES.map(f => (
              <div key={f.code} className="group rounded-2xl border border-gray-100 bg-gray-50 p-8 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-200">
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-amber-500">{f.code}</span>
                    <h3 className="mt-1 text-xl font-bold text-gray-900">{isAr ? f.ar : f.en}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-700">{f.units}</div>
                    <div className="text-xs text-gray-400">{isAr ? 'وحدة' : 'units'}</div>
                  </div>
                </div>
                <p className="mb-6 leading-relaxed text-gray-500">{isAr ? f.descAr : f.descEn}</p>
                <div className="flex flex-wrap gap-2">
                  {f.specs.map(spec => (
                    <span key={spec} className="rounded-md bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAINTENANCE ──────────────────────────────────── */}
      <section className="bg-gray-50 py-24 border-y border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                {isAr ? 'الصيانة والجاهزية' : 'Maintenance & Readiness'}
              </p>
              <h2 className="mb-6 text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
                {isAr
                  ? 'أسطول دائم الجاهزية.'
                  : 'A permanently ready fleet.'}
              </h2>
              <p className="mb-8 leading-relaxed text-gray-500">
                {isAr
                  ? 'نحافظ على معدل توفر أسطول أعلى من 95% من خلال برنامج صيانة وقائية صارم وفريق فني داخلي متخصص.'
                  : 'We maintain fleet availability above 95% through a strict preventive maintenance program and a dedicated in-house technical team.'}
              </p>
              <ul className="space-y-3">
                {MAINTENANCE.map(m => (
                  <li key={m.en} className="flex items-start gap-3 text-gray-600">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-blue-700" />
                    <span>{isAr ? m.ar : m.en}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              {[
                { icon: Activity, value: '95%+', labelEn: 'Fleet availability rate', labelAr: 'معدل توفر الأسطول' },
                { icon: Wrench,   value: '10k',  labelEn: 'km between scheduled services', labelAr: 'كيلومتر بين الصيانة المجدولة' },
                { icon: CheckCircle2, value: '100%', labelEn: 'GPS-tracked vehicles', labelAr: 'من المركبات تحت تتبع GPS' },
              ].map(s => (
                <div key={s.value} className="flex items-center gap-5 rounded-2xl border border-gray-200 bg-white p-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
                    <s.icon size={22} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{s.value}</div>
                    <div className="text-sm text-gray-500">{isAr ? s.labelAr : s.labelEn}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">
            {isAr ? 'تحتاج إلى تفاصيل الأسطول؟' : 'Need fleet specifications?'}
          </h2>
          <p className="mb-8 text-gray-500">
            {isAr ? 'فريقنا جاهز لمناقشة الوحدات المناسبة لشحنتك.' : 'Our team is ready to discuss the right units for your cargo.'}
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
