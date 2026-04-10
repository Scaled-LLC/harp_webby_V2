import { createBrowserRouter } from 'react-router'
import { WebinarLayout } from '@/components/layout/WebinarLayout'
import { SimpleHarpLayout } from '@/components/layout/SimpleHarpLayout'
import { VslLayout } from '@/components/layout/VslLayout'

import { HomePage } from '@/pages/webinar/HomePage'
import { ConfirmationPage } from '@/pages/webinar/ConfirmationPage'
import { ContactPage } from '@/pages/ContactPage'
import { RefundPolicyPage } from '@/pages/RefundPolicyPage'
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage'
import { TermsPage } from '@/pages/TermsPage'
import { TrainingPage } from '@/pages/vsl/TrainingPage'
import { WatchPage } from '@/pages/vsl/WatchPage'
import { ApplyPage } from '@/pages/vsl/ApplyPage'
import { CallConfirmedPage } from '@/pages/vsl/CallConfirmedPage'

export const router = createBrowserRouter([
  {
    element: <WebinarLayout />,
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
      { path: 'privacy-policy', element: <PrivacyPolicyPage /> },
      { path: 'terms', element: <TermsPage /> },
    ],
  },
  {
    element: <VslLayout />,
    children: [
      { path: 'training', element: <TrainingPage /> },
      { path: 'watch', element: <WatchPage /> },
      { path: 'apply', element: <ApplyPage /> },
      { path: 'call-confirmed', element: <CallConfirmedPage /> },
    ],
  },
])
