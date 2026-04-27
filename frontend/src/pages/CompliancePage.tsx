import { ArrowLeft, ArrowRight, Shield, Lock, FileCheck, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useLang } from '@/hooks/useLang'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Button } from '@/components/ui'

const CERTS = [
  {
    icon: FileCheck,
    code: 'ISO 9001',
    en: 'Quality Management',
    ar: 'إدارة الجودة',
    textEn: 'Our Quality Management System ensures consistent service delivery, documented procedures, and continuous improvement across all operations.',
    textAr: 'يضمن نظام إدارة الجودة لدينا تقديم خدمة متسقة وإجراءات موثقة وتحسينًا مستمرًا في جميع العمليات.',
    status: 'Active',
  },
  {
    icon: Lock,
    code: 'CCC',
    en: 'Cybersecurity Compliance',
    ar: 'الامتثال للأمن السيبراني',
    textEn: 'Certified under Saudi Arabia\'s Cybersecurity Controls Compliance (CCC) framework — protecting client data and operational systems.',
    textAr: 'معتمدون وفق إطار امتثال ضوابط الأمن السيبراني (CCC) في المملكة العربية السعودية — حماية بيانات العملاء والأنظمة التشغيلية.',
    status: 'Active',
  },
  {
    icon: Shield,
    code: 'HSE',
    en: 'Health, Safety & Environment',
    ar: 'الصحة والسلامة والبيئة',
    textEn: 'Comprehensive HSE policy covering driver safety, cargo handling, environmental protection, and incident response protocols.',
    textAr: 'سياسة HSE شاملة تغطي سلامة السائقين ومناولة البضائع وحماية البيئة وبروتوكولات الاستجابة للحوادث.',
    status: 'Active',
  },
  {
    icon: AlertTriangle,
    code: 'ADR',
    en: 'Dangerous Goods Transport',
    ar: 'نقل البضائع الخطرة',
    textEn: 'Certified for the transport of hazardous materials in compliance with ADR regulations and Saudi GCAM requirements.',
    textAr: 'معتمدون لنقل المواد الخطرة وفقاً للوائح ADR ومتطلبات هيئة الجمارك السعودية.',
    status: 'Active',
  },
]

const POLICIES = [
  { en: 'Zero tolerance for unsafe driving behaviour', ar: 'تسامح صفري مع سلوك القيادة غير الآمن' },
  { en: 'Mandatory pre-trip vehicle inspection checklist', ar: 'قائمة فحص إلزامية للمركبة قبل الرحلة' },
  { en: 'Drug and alcohol testing program', ar: 'برنامج اختبار المخدرات والكحول' },
  { en: 'Speed limiter installed on all vehicles', ar: 'محدد سرعة مركب في جميع المركبات' },
  { en: 'Driver fatigue management policy', ar: 'سياسة إدارة إجهاد السائق' },
  { en: 'Incident reporting within 1 hour', ar: 'الإبلاغ عن الحوادث خلال ساعة واحدة' },
  { en: 'Environmental spill response plan', ar: 'خطة الاستجابة للانسكابات البيئية' },
  { en: 'Annual third-party audit', ar: 'تدقيق سنوي من طرف ثالث' },
]

export function CompliancePage() {
  const [lang] = useLang()
  const isAr = lang === 'ar'
  const Arrow = isAr ? ArrowLeft : ArrowRight
  useDocumentTitle(isAr ? 'الامتثال' : 'Compliance', isAr)

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white py-24 lg:py-32 border-b border-gray-100">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(30,64,175,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(30,64,175,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_20%_50%,#000_30%,transparent_70%)]" />
        <div className="relative container mx-auto px-6">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            <span className="h-px w-6 bg-blue-700" />
            {isAr ? 'الامتثال والاعتماد' : 'Compliance & Certifications'}
          </p>
          <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            {isAr
              ? <><span>نشغّل وفق</span><br /><span className="text-blue-700">أعلى معايير الامتثال.</span></>
              : <><span>We operate under</span><br /><span className="text-blue-700">the highest compliance standards.</span></>}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-gray-500">
            {isAr
              ? 'الامتثال ليس مجرد متطلب — إنه ركيزة ثقتنا مع شركائنا الصناعيين.'
              : 'Compliance is not just a requirement — it is the foundation of our trust with industrial partners.'}
          </p>
        </div>
      </section>

      {/* ── PHILOSOPHY: KAIZEN / PDCA ────────────────────── */}
      <section className="bg-white py-24 border-b border-gray-100">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            {isAr ? 'فلسفتنا' : 'Our Philosophy'}
          </p>
          <h2 className="mb-3 max-w-3xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
            {isAr ? '"الجودة ليست غاية، بل رحلة لا تتوقف."' : '"Quality is not a destination — it\'s a journey that never stops."'}
          </h2>
          <p className="mb-12 max-w-3xl text-base leading-relaxed text-gray-500">
            {isAr
              ? 'نؤمن أن التميّز التشغيلي يُبنى تدريجياً بقرارات يومية صغيرة ومقصودة. لذلك نتبنّى مبدأ Kaizen — التحسين المستمر — كثقافة مؤسسية تدفع كل فريق إلى مراجعة أدائه وتطوير عملياته بشكل دوري، استناداً إلى بيانات فعلية ومعايير عالمية معتمدة.'
              : 'We believe operational excellence is built gradually through small, deliberate daily decisions. That\'s why we adopt the Kaizen principle — continuous improvement — as a corporate culture that drives every team to review its performance and refine its processes regularly, based on real data and certified global standards.'}
          </p>

          {/* PDCA cycle */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { letter: 'P', en: 'Plan',  ar: 'تخطيط', descEn: 'Define the goal, design the procedure to the highest standards.', descAr: 'نُحدّد الهدف، ونرسم الإجراء وفق أعلى المعايير.' },
              { letter: 'D', en: 'Do',    ar: 'تنفيذ', descEn: 'Execute with discipline; document every stage precisely.',         descAr: 'نُطبّق بانضباط، ونوثّق كل مرحلة بدقة.' },
              { letter: 'C', en: 'Check', ar: 'قياس',  descEn: 'Evaluate outcomes with KPIs and real-world data.',                  descAr: 'نُقيّم النتائج بمؤشرات وبيانات واقعية.' },
              { letter: 'A', en: 'Act',   ar: 'تحسين', descEn: 'Refine the procedure, then begin a more mature cycle.',             descAr: 'نُطوّر الإجراء، ونبدأ دورة جديدة أكثر نضجاً.' },
            ].map(s => (
              <article key={s.letter} className="rounded-2xl border border-gray-200 bg-gray-50/60 p-6 transition-colors hover:bg-white hover:border-blue-200">
                <div className="mb-3 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold text-blue-700">{s.letter}</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">{isAr ? s.ar : s.en}</span>
                </div>
                <p className="text-sm leading-relaxed text-gray-500">{isAr ? s.descAr : s.descEn}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ───────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            {isAr ? 'شهاداتنا' : 'Our Certifications'}
          </p>
          <h2 className="mb-14 max-w-2xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
            {isAr
              ? 'اعتمادات موثقة، لا وعود فارغة.'
              : 'Documented certifications, not empty promises.'}
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {CERTS.map(c => (
              <div key={c.code} className="group rounded-2xl border border-gray-100 bg-gray-50 p-8 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-200">
                <div className="mb-5 flex items-start justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-sm group-hover:bg-blue-800 transition-colors">
                    <c.icon size={20} />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {isAr ? 'ساري' : c.status}
                  </span>
                </div>
                <div className="mb-1 font-mono text-xs font-bold text-amber-500">{c.code}</div>
                <h3 className="mb-3 text-lg font-bold text-gray-900">{isAr ? c.ar : c.en}</h3>
                <p className="leading-relaxed text-gray-500">{isAr ? c.textAr : c.textEn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HSE POLICIES ─────────────────────────────────── */}
      <section className="bg-gray-50 py-24 border-y border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                {isAr ? 'سياسات HSE' : 'HSE Policies'}
              </p>
              <h2 className="mb-6 text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
                {isAr
                  ? 'السلامة ليست خياراً، هي معيار.'
                  : 'Safety is not an option — it\'s a standard.'}
              </h2>
              <p className="leading-relaxed text-gray-500">
                {isAr
                  ? 'كل قرار تشغيلي يأخذ في الحسبان سلامة السائق والمجتمع والبيئة. إليك ما نطبقه يومياً:'
                  : 'Every operational decision accounts for driver safety, community, and environment. Here\'s what we apply daily:'}
              </p>
            </div>
            <ul className="space-y-3">
              {POLICIES.map(p => (
                <li key={p.en} className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white px-5 py-4 text-gray-700">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-blue-700" />
                  <span>{isAr ? p.ar : p.en}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── GOVERNANCE POLICIES ──────────────────────────── */}
      <section className="bg-white py-24 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            {isAr ? 'السياسات' : 'Policies'}
          </p>
          <h2 className="mb-12 max-w-2xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
            {isAr ? 'إطار الحوكمة المعتمد.' : 'Our certified governance framework.'}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                abbr: 'HSE',
                nameEn: 'Health, Safety & Environment',
                nameAr: 'سياسة الصحة والسلامة والبيئة',
                classEn: 'Public',
                classAr: 'عامة',
                descEn: 'Governs personnel safety, cargo handling, environmental protection, and incident response across all operations.',
                descAr: 'تحكم سلامة العاملين، مناولة البضائع، حماية البيئة، والاستجابة للحوادث في جميع العمليات.',
              },
              {
                abbr: 'CoCE',
                nameEn: 'Code of Conduct & Ethics',
                nameAr: 'مدونة قواعد السلوك والأخلاق المهنية',
                classEn: 'Public',
                classAr: 'عامة',
                descEn: 'Defines our standards for professional conduct, integrity, and ethical decision-making with clients and partners.',
                descAr: 'تحدد معاييرنا للسلوك المهني والنزاهة واتخاذ القرارات الأخلاقية مع العملاء والشركاء.',
              },
              {
                abbr: 'AUP',
                nameEn: 'Acceptable Use Policy',
                nameAr: 'سياسة الاستخدام المقبول',
                classEn: 'Internal',
                classAr: 'داخلية',
                descEn: 'Sets boundaries for the use of company assets, IT systems, and digital communications by all employees.',
                descAr: 'تضع حدود استخدام أصول الشركة وأنظمة تقنية المعلومات والاتصالات الرقمية لجميع الموظفين.',
              },
              {
                abbr: 'PDCP',
                nameEn: 'Privacy & Data Confidentiality Policy',
                nameAr: 'سياسة الخصوصية وسرية البيانات',
                classEn: 'Internal',
                classAr: 'داخلية',
                descEn: 'Governs the handling, storage, and protection of client and operational data — aligned with national regulation.',
                descAr: 'تحكم تداول وتخزين وحماية بيانات العملاء والتشغيل — متوافقة مع الأنظمة الوطنية.',
              },
            ].map(p => (
              <article key={p.abbr} className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-blue-200 hover:shadow-md">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-700 text-white font-mono text-xs font-bold">
                      {p.abbr}
                    </div>
                    <span
                      className={
                        p.classEn === 'Public'
                          ? 'inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100'
                          : 'inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-100'
                      }
                    >
                      <span className={p.classEn === 'Public' ? 'h-1.5 w-1.5 rounded-full bg-emerald-500' : 'h-1.5 w-1.5 rounded-full bg-amber-500'} />
                      {isAr ? p.classAr : p.classEn}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-gray-300">v1.0</span>
                </div>
                <h3 className="mb-2 text-base font-bold text-gray-900">{isAr ? p.nameAr : p.nameEn}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{isAr ? p.descAr : p.descEn}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATEMENT ────────────────────────────────────── */}
      <section className="bg-blue-700 py-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <Shield size={40} className="mx-auto mb-6 text-amber-400" />
            <blockquote className="text-xl font-medium leading-relaxed text-white sm:text-2xl">
              {isAr
                ? '"الامتثال يعني أننا نستطيع أن نعد بشيء، ونفي به. كل وثيقة، كل رحلة، كل عميل."'
                : '"Compliance means we can promise something and deliver on it. Every document, every trip, every client."'}
            </blockquote>
            <p className="mt-4 text-white/60">{isAr ? '— فريق العمليات، سبكو' : '— Operations Team, SPCO'}</p>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">
            {isAr ? 'تحتاج إلى نسخة من شهاداتنا؟' : 'Need a copy of our certifications?'}
          </h2>
          <p className="mb-8 text-gray-500">
            {isAr ? 'تواصل معنا وسنرسل لك حزمة الامتثال الكاملة.' : 'Contact us and we\'ll send you the full compliance package.'}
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
