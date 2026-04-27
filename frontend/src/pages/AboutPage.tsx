import { ArrowLeft, ArrowRight, CheckCircle2, Users, Award, TrendingUp } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useLang } from '@/hooks/useLang'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Button } from '@/components/ui'

const PRINCIPLES = [
  {
    num: '01',
    en: 'Reliability',
    ar: 'الموثوقية',
    textEn: 'We deliver on every commitment — on time, every time. Our clients plan their operations around our consistency.',
    textAr: 'نفي بكل التزام — في الوقت المحدد، في كل مرة. يخطط عملاؤنا لعملياتهم بناءً على اتساقنا.',
  },
  {
    num: '02',
    en: 'Operational Discipline',
    ar: 'الانضباط التشغيلي',
    textEn: 'Every trip follows documented procedures. Nothing is improvised; everything is measured.',
    textAr: 'كل رحلة تسير وفق إجراءات موثقة. لا شيء يُترك للارتجال؛ كل شيء يُقاس.',
  },
  {
    num: '03',
    en: 'Full Transparency',
    ar: 'الشفافية الكاملة',
    textEn: 'Our clients see everything — route status, documents, PODs — in real time, with no surprises.',
    textAr: 'يرى عملاؤنا كل شيء — حالة المسار، الوثائق، إثباتات التسليم — في الوقت الفعلي، دون مفاجآت.',
  },
  {
    num: '04',
    en: 'Continuous Improvement',
    ar: 'التحسين المستمر',
    textEn: 'We track KPIs, review incidents, and improve our SOPs — so performance compounds over time.',
    textAr: 'نتتبع مؤشرات الأداء، نراجع الحوادث، ونطور إجراءاتنا التشغيلية — حتى يتصاعد الأداء مع الوقت.',
  },
]

const STANDARDS = ['ISO 9001', 'Cybersecurity CCC', 'HSE Policy', 'SOP Framework']

const MILESTONES = [
  { year: '2010', en: 'Founded in Yanbu Al Sinaiyah', ar: 'التأسيس في ينبع الصناعية' },
  { year: '2014', en: 'First ISO 9001 certification', ar: 'أول شهادة ISO 9001' },
  { year: '2018', en: 'Fleet expanded to 100+ units', ar: 'توسع الأسطول إلى أكثر من 100 وحدة' },
  { year: '2022', en: 'Cybersecurity CCC compliance', ar: 'الامتثال لمعايير الأمن السيبراني CCC' },
  { year: '2024', en: '500+ monthly trips milestone', ar: 'إنجاز 500+ رحلة شهرية' },
]

export function AboutPage() {
  const [lang] = useLang()
  const isAr = lang === 'ar'
  const Arrow = isAr ? ArrowLeft : ArrowRight
  useDocumentTitle(isAr ? 'عن الشركة' : 'About', isAr)

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white pb-0 pt-20 lg:pt-28 border-b border-gray-100">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(30,64,175,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(30,64,175,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_80%_30%,#000_30%,transparent_70%)]" />
        <div className="relative container mx-auto px-6">
          <nav className="mb-8 flex items-center gap-2 text-xs text-gray-400">
            <NavLink to="/" className="hover:text-blue-700 transition-colors">{isAr ? 'الرئيسية' : 'Home'}</NavLink>
            <span>/</span>
            <span className="text-gray-700 font-semibold">{isAr ? 'عن الشركة' : 'About'}</span>
          </nav>

          <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            <span className="h-px w-6 bg-blue-700" />
            {isAr ? 'من نحن' : 'Who We Are'}
          </p>

          <h1 className="mb-5 max-w-3xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            {isAr
              ? <><span>نقل صناعي مبني</span><br /><span className="text-blue-700">على الانضباط والثقة.</span></>
              : <><span>Industrial transport</span><br /><span className="text-blue-700">built on discipline and trust.</span></>}
          </h1>

          <p className="mb-12 max-w-2xl text-lg leading-relaxed text-gray-500">
            {isAr
              ? 'سبكو للخدمات اللوجستية شركة نقل متخصصة تخدم كبرى الشركات الصناعية في المملكة العربية السعودية — بأسطول منضبط وإجراءات موثقة وتوثيق متكامل.'
              : 'SPCO Logistics is a specialist transport company serving the Kingdom\'s largest industrial companies — with a disciplined fleet, documented procedures, and integrated tracking.'}
          </p>

          {/* Inline stats strip */}
          <div className="grid grid-cols-2 gap-px rounded-2xl bg-gray-100 overflow-hidden sm:grid-cols-4">
            {[
              { value: '500+', labelEn: 'Monthly trips',      labelAr: 'رحلة شهرياً'     },
              { value: '99%',  labelEn: 'On-time delivery',   labelAr: 'التسليم في الوقت' },
              { value: '100+', labelEn: 'Fleet units',        labelAr: 'وحدة في الأسطول' },
              { value: '14+',  labelEn: 'Years in operation', labelAr: 'سنة تشغيل'        },
            ].map(s => (
              <div key={s.value} className="bg-white px-8 py-6 text-center">
                <div className="text-2xl font-bold text-blue-700 sm:text-3xl">{s.value}</div>
                <div className="mt-1 text-xs text-gray-400">{isAr ? s.labelAr : s.labelEn}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STORY ────────────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                {isAr ? 'قصتنا' : 'Our Story'}
              </p>
              <h2 className="mb-6 text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
                {isAr
                  ? 'من ينبع إلى قلب الصناعة السعودية.'
                  : 'From Yanbu to the heart of Saudi industry.'}
              </h2>
              <div className="space-y-4 text-gray-500 leading-relaxed">
                <p>
                  {isAr
                    ? 'تأسست سبكو في ينبع الصناعية — مدينة الطاقة والبتروكيماويات. منذ اليوم الأول، بنينا شركة تخدم المصانع، لا مجرد شركة تمتلك شاحنات.'
                    : 'SPCO was founded in Yanbu Al Sinaiyah — the city of energy and petrochemicals. From day one, we built a company that serves factories, not just one that owns trucks.'}
                </p>
                <p>
                  {isAr
                    ? 'عبر أكثر من عقد من الخدمة لشركات مثل أرامكو وسابك وما\'ادن، طورنا منظومة تشغيلية متكاملة: كل رحلة موثقة، كل سائق مدرّب، كل عميل موثوق.'
                    : 'Through more than a decade serving companies like Aramco, SABIC, and Ma\'aden, we developed an integrated operating system: every trip documented, every driver trained, every client assured.'}
                </p>
                <p>
                  {isAr
                    ? 'اليوم، ننفذ أكثر من 500 رحلة شهرياً بمعدل تسليم في الوقت يتجاوز 99% — رقم لا نتفاخر به فحسب، بل نقيسه ونوثقه.'
                    : 'Today we execute 500+ trips monthly with on-time delivery exceeding 99% — a number we don\'t just boast about, but measure and document.'}
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative">
              <div className="absolute start-[19px] top-0 bottom-0 w-px bg-gray-100" />
              <div className="space-y-6">
                {MILESTONES.map(m => (
                  <div key={m.year} className="relative flex gap-5">
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-blue-700 bg-white">
                      <div className="h-2.5 w-2.5 rounded-full bg-blue-700" />
                    </div>
                    <div className="pt-1.5">
                      <span className="font-mono text-xs font-semibold text-amber-500">{m.year}</span>
                      <p className="mt-0.5 text-sm font-medium text-gray-700">{isAr ? m.ar : m.en}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRINCIPLES ───────────────────────────────────── */}
      <section className="bg-gray-50 py-24 border-y border-gray-100">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            {isAr ? 'مبادئنا' : 'Our Principles'}
          </p>
          <h2 className="mb-14 max-w-2xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
            {isAr
              ? 'القيم التي تحكم كل قرار نتخذه.'
              : 'The values that govern every decision we make.'}
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {PRINCIPLES.map(p => (
              <div key={p.num} className="rounded-2xl border border-gray-200 bg-white p-8 hover:border-blue-200 hover:shadow-md transition-all duration-200">
                <span className="mb-4 block font-mono text-3xl font-light text-blue-700/30">{p.num}</span>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{isAr ? p.ar : p.en}</h3>
                <p className="leading-relaxed text-gray-500">{isAr ? p.textAr : p.textEn}</p>
              </div>
            ))}
          </div>

          {/* Standards row */}
          <div className="mt-12 flex flex-wrap gap-3">
            {STANDARDS.map(s => (
              <span key={s} className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <CheckCircle2 size={14} />
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP MESSAGES ─────────────────────────── */}
      <section className="bg-white py-24 border-b border-gray-100">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            {isAr ? 'رسالتنا' : 'Leadership Messages'}
          </p>
          <h2 className="mb-14 max-w-2xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
            {isAr ? 'كلمة من القيادة.' : 'A word from leadership.'}
          </h2>

          <div className="grid gap-6 lg:grid-cols-2">
            {[
              {
                titleEn: 'Chief Executive Officer',
                titleAr: 'الرئيس التنفيذي',
                quoteAr:
                  'في SPCO، ندرك أن قطاع الخدمات اللوجستية هو الشريان الحيوي لقطاع الأعمال في المملكة العربية السعودية. رؤيتنا منذ اليوم الأول لم تكن مجرد تقديم سعة نقل إضافية للسوق، بل إرساء معيار جديد ومبتكر للموثوقية والانضباط المؤسسي. نحن لا نسعى لعمليات نقل عابرة، بل نبني شراكات استراتيجية طويلة الأمد مع عملائنا. من خلال الاستثمار المستمر في بنيتنا التقنية وتبني أعلى معايير الجودة العالمية والأمن السيبراني، نهدف إلى أن نكون الركيزة الأساسية التي تعتمد عليها كبرى الشركات لتحقيق أهدافها التوسعية بأمان، وشفافية، وثقة تامة.',
                quoteEn:
                  'At SPCO, we recognise that logistics is the lifeline of every business in Saudi Arabia. From day one, our vision was never simply to add transport capacity to the market — it was to set a new and innovative standard for reliability and operational discipline. We don\'t pursue one-off shipments; we build long-term strategic partnerships with our clients. Through continuous investment in our technical infrastructure and the adoption of the highest global quality and cybersecurity standards, we aim to be the cornerstone that the Kingdom\'s largest companies rely on to achieve their growth ambitions — safely, transparently, and with complete confidence.',
              },
              {
                titleEn: 'General Manager',
                titleAr: 'المدير العام',
                quoteAr:
                  'التميز التشغيلي في SPCO ليس مجرد شعار، بل هو نموذج عمل يومي نطبقه بصرامة في كل رحلة. لقد صممنا عملياتنا وإجراءاتنا لتضمن الوضوح التام والتنفيذ المنضبط؛ بدءاً من التخطيط المسبق، مروراً بالتتبع اللحظي، وصولاً إلى التوثيق الرقمي للتسليم. نحن ندرك أن التعقيد اللوجستي قد يعيق نمو الأعمال، لذا يتمثل دورنا في تحويل هذا التعقيد إلى حلول عملية مبسطة وموثوقة. فريقنا يضع سلامة الأصول والالتزام الصارم بالوقت على رأس أولوياته، لنضمن لعملائنا تجربة سلسة، خالية من المفاجآت، وتدعم كفاءة سلاسل الإمداد لديهم.',
                quoteEn:
                  'Operational excellence at SPCO is not a slogan — it\'s a daily working model we apply rigorously on every trip. We\'ve designed our operations and procedures to ensure complete clarity and disciplined execution: from upfront planning, through real-time tracking, to digital proof of delivery. We know that logistical complexity can hold business growth back, so our role is to convert that complexity into simple, reliable, practical solutions. Our team puts asset safety and strict on-time commitment at the top of its priorities — ensuring our clients a smooth, surprise-free experience that supports the efficiency of their supply chains.',
              },
            ].map(m => (
              <article key={m.titleEn} className="rounded-2xl border border-gray-200 bg-gradient-to-br from-blue-50/40 to-white p-8 shadow-sm">
                <svg className="mb-5 h-7 w-7 text-blue-700/30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2H4v2h1a4 4 0 0 0 4-4V7zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V7z"/>
                </svg>
                <p className="mb-6 leading-relaxed text-gray-600 text-[15px]">
                  {isAr ? m.quoteAr : m.quoteEn}
                </p>
                <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-white text-xs font-bold">
                    {(isAr ? m.titleAr : m.titleEn).split(' ').map(w => w[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">{isAr ? m.titleAr : m.titleEn}</div>
                    <div className="text-xs text-gray-400">SPCO Logistics</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 gap-8 text-center sm:grid-cols-4">
            {[
              { icon: TrendingUp, value: '500+', labelEn: 'Trips per month',   labelAr: 'رحلة شهرياً'   },
              { icon: CheckCircle2, value: '99%', labelEn: 'On-time delivery',  labelAr: 'التسليم في الوقت' },
              { icon: Users,        value: '10+', labelEn: 'Partner companies', labelAr: 'شركة شريكة'  },
              { icon: Award,        value: '14+', labelEn: 'Years of service',  labelAr: 'سنة خدمة'      },
            ].map(s => (
              <div key={s.value} className="group">
                <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white transition-all duration-200">
                  <s.icon size={20} />
                </div>
                <div className="text-4xl font-bold text-blue-700">{s.value}</div>
                <div className="mt-1 text-sm text-gray-500">{isAr ? s.labelAr : s.labelEn}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="bg-gray-50 py-20 border-t border-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">
            {isAr ? 'هل أنت جاهز للعمل معنا؟' : 'Ready to work with us?'}
          </h2>
          <p className="mb-8 text-gray-500">
            {isAr ? 'تواصل مع فريقنا لمناقشة احتياجات النقل الخاصة بك.' : 'Reach out to our team to discuss your transport requirements.'}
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
