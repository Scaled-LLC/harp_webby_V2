import { createBrowserRouter } from 'react-router'
import type { ComponentType } from 'react'
import { WebinarLayout } from '@/components/layout/WebinarLayout'
import { EvergreenWebinarLayout } from '@/components/layout/EvergreenWebinarLayout'
import { HomePage } from '@/pages/webinar/HomePage'
import { EgHomePage } from '@/pages/evergreen/EgHomePage'
import { RootLayout } from '@/components/layout/RootLayout'

// Lazy-load every page except the landing page (HomePage) to reduce initial bundle
type LazyModule = Record<string, ComponentType>
const lazyPage = (loader: () => Promise<LazyModule>, name: string) => ({
  lazy: async () => {
    const mod = await loader()
    return { Component: mod[name] }
  },
})

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      {
        element: <WebinarLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'almost-there', ...lazyPage(() => import('@/pages/webinar/AlmostTherePage'), 'AlmostTherePage') },
          { path: 'confirmation', ...lazyPage(() => import('@/pages/webinar/ConfirmationPage'), 'ConfirmationPage') },
        ],
      },
      {
        element: <WebinarLayout consentMode='text' />,
        children: [{ path: 'b', element: <HomePage /> }],
      },
      {
        path: 'eg',
        element: <EvergreenWebinarLayout />,
        children: [
          { index: true, element: <EgHomePage /> },
          { path: 'almost-there', ...lazyPage(() => import('@/pages/evergreen/EgAlmostTherePage'), 'EgAlmostTherePage') },
          { path: 'confirmation', ...lazyPage(() => import('@/pages/evergreen/EgConfirmationPage'), 'EgConfirmationPage') },
        ],
      },
      {
        lazy: async () => {
          const { SimpleHarpLayout } = await import('@/components/layout/SimpleHarpLayout')
          return { Component: SimpleHarpLayout }
        },
        children: [{ path: 'dm', ...lazyPage(() => import('@/pages/dm-qualifier/QualifierPage'), 'QualifierPage') }],
      },
      {
        lazy: async () => {
          const { SimpleHarpLayout } = await import('@/components/layout/SimpleHarpLayout')
          return { Component: SimpleHarpLayout }
        },
        children: [
          { path: 'contact', ...lazyPage(() => import('@/pages/ContactPage'), 'ContactPage') },
          { path: 'refund-policy', ...lazyPage(() => import('@/pages/RefundPolicyPage'), 'RefundPolicyPage') },
          { path: 'privacy-policy', ...lazyPage(() => import('@/pages/PrivacyPolicyPage'), 'PrivacyPolicyPage') },
          { path: 'terms', ...lazyPage(() => import('@/pages/TermsPage'), 'TermsPage') },
        ],
      },
      {
        lazy: async () => {
          const { VslLayout } = await import('@/components/layout/VslLayout')
          return { Component: VslLayout }
        },
        children: [
          { path: 'training', ...lazyPage(() => import('@/pages/vsl/TrainingPage'), 'TrainingPage') },
          { path: 'watch', ...lazyPage(() => import('@/pages/vsl/WatchPage'), 'WatchPage') },
          { path: 'apply', ...lazyPage(() => import('@/pages/vsl/ApplyPage'), 'ApplyPage') },
          { path: 'call-confirmed', ...lazyPage(() => import('@/pages/vsl/CallConfirmedPage'), 'CallConfirmedPage') },
        ],
      },
    ],
  },
])
