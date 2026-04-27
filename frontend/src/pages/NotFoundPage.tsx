import { ArrowLeft, ArrowRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useLang } from '@/hooks/useLang'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Button } from '@/components/ui'

export function NotFoundPage() {
  const [lang] = useLang()
  const isAr = lang === 'ar'
  const Arrow = isAr ? ArrowLeft : ArrowRight
  useDocumentTitle(isAr ? '404 — صفحة غير موجودة' : '404 — Page Not Found', isAr)

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-gray-50 py-24">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(30,64,175,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(30,64,175,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_70%)]" />
      <div className="relative container mx-auto px-6 text-center">
        <p className="font-mono text-7xl font-bold tracking-tight text-blue-700 sm:text-8xl">
          404
        </p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
          {isAr ? 'الصفحة غير موجودة' : 'Page not found'}
        </h1>
        <p className="mx-auto mt-3 mb-8 max-w-md text-gray-500 leading-relaxed">
          {isAr
            ? 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها — تحقّق من الرابط أو ارجع إلى الرئيسية.'
            : 'The page you\'re looking for doesn\'t exist or has been moved. Check the URL or head back home.'}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <NavLink to="/">
            <Button size="lg" variant="primary" className="gap-2.5">
              {isAr ? 'العودة إلى الرئيسية' : 'Back to Home'}
              <Arrow size={16} />
            </Button>
          </NavLink>
          <NavLink to="/contact">
            <Button size="lg" variant="ghost">
              {isAr ? 'اتصل بنا' : 'Contact Us'}
            </Button>
          </NavLink>
        </div>
      </div>
    </section>
  )
}
