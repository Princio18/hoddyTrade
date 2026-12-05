import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Cart from './pages/Cart.jsx'
import PageStub from './pages/PageStub.jsx'
import { useI18n } from './i18n/LanguageContext.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const { t } = useI18n()

  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main">
        {t('skip')}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new-collection" element={<PageStub titleKey="page.newCollection" />} />
          <Route path="/heavyweight-fleece" element={<PageStub titleKey="page.heavyweight" />} />
          <Route path="/search" element={<PageStub titleKey="page.search" />} />
          <Route path="/login" element={<PageStub titleKey="page.login" />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<PageStub titleKey="page.notFound" />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
