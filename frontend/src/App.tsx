import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LangProvider } from '@/contexts/LangContext'
import { RootLayout } from '@/layouts/RootLayout'
import { HomePage } from '@/pages/HomePage'
import { AboutPage } from '@/pages/AboutPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { FleetPage } from '@/pages/FleetPage'
import { CompliancePage } from '@/pages/CompliancePage'
import { ContactPage } from '@/pages/ContactPage'

export default function App() {
  return (
    <LangProvider>
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="fleet" element={<FleetPage />} />
          <Route path="compliance" element={<CompliancePage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </LangProvider>
  )
}
