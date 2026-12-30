
import { useLayoutEffect, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router'

import SiteLayout from '../components/layout/SiteLayout'

import Home from '../pages/Home'
import Services from '../pages/Services'
import ServiceDetail from '../pages/ServiceDetail'
import Work from '../pages/Work'
import ImagesGallery from '../pages/ImagesGallery'
import WorkVideos from '../pages/WorkVideos'
import Process from '../pages/Process'
import About from '../pages/About'
import Contact from '../pages/Contact'
import FAQ from '../pages/FAQ'

import AdminLogin from '../pages/admin/AdminLogin'
import AdminDashboard from '../pages/admin/AdminDashboard'
import EnquiryPeriodPage from '../pages/admin/EnquiryPeriodPage'
import FAQQuestionsPage from '../pages/admin/FAQQuestionsPage'
import ProtectedRoute from './ProtectedRoute'

function ScrollToTop() {
  const { pathname, search, hash, key } = useLocation()

  // Let intentional in-page anchors (for example Contact's enquiry form)
  // handle their own target. Every normal route transition starts at the top.
  useLayoutEffect(() => {
    if (hash) return

    const root = document.documentElement
    const previousScrollBehavior = root.style.scrollBehavior

    // Override the site's smooth-scroll CSS for a deterministic route reset.
    root.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    root.scrollTop = 0
    document.body.scrollTop = 0

    // Restore the original CSS setting immediately after starting the scroll.
    root.style.scrollBehavior = previousScrollBehavior
  }, [pathname, search, hash, key])

  // Disable browser scroll restoration so Back/Forward navigation follows
  // the same top-of-page rule as regular in-app navigation.
  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  return null
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />

          <Route path="/portfolio" element={<Work />} />
          <Route path="/images" element={<ImagesGallery />} />
          <Route path="/videos" element={<WorkVideos />} />
          <Route path="/work/videos" element={<Navigate to="/videos" replace />} />
          <Route
            path="/work"
            element={<Navigate to="/portfolio" replace />}
          />

          <Route path="/process" element={<Process />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route element={<ProtectedRoute />}>
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />
          <Route
            path="/admin/enquiries/:period"
            element={<EnquiryPeriodPage />}
          />
          <Route
            path="/admin/faq-questions"
            element={<FAQQuestionsPage />}
          />
        </Route>

        <Route
          path="/admin"
          element={<Navigate to="/admin/login" replace />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
