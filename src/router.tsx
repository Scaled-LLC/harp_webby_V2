import { createBrowserRouter } from 'react-router'
import { HarpLayout } from '@/components/layout/HarpLayout'
import { SimpleHarpLayout } from '@/components/layout/SimpleHarpLayout'
import { VslFunnelLayout } from '@/components/layout/VslFunnelLayout'

import { HomePage } from '@/pages/HomePage'
import { ConfirmationPage } from '@/pages/ConfirmationPage'
import { ContactPage } from '@/pages/ContactPage'
import { RefundPolicyPage } from '@/pages/RefundPolicyPage'
import { TermsPage } from '@/pages/TermsPage'
import { TrainingPage } from '@/pages/TrainingPage'
import { WatchPage } from '@/pages/WatchPage'
import { ApplyPage } from '@/pages/ApplyPage'
import { CallConfirmedPage } from '@/pages/CallConfirmedPage'

export const router = createBrowserRouter([
  {
    element: <HarpLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'confirmation', element: <ConfirmationPage /> },
    ],
  },
  {
    element: <SimpleHarpLayout />,
    children: [
      { path: 'contact', element: <ContactPage /> },
      { path: 'refund-policy', element: <RefundPolicyPage /> },
      { path: 'terms', element: <TermsPage /> },
    ],
  },
  {
    element: <VslFunnelLayout />,
    children: [
      { path: 'training', element: <TrainingPage /> },
      { path: 'watch', element: <WatchPage /> },
      { path: 'apply', element: <ApplyPage /> },
      { path: 'call-confirmed', element: <CallConfirmedPage /> },
    ],
  },
])
