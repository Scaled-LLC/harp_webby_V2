import { createBrowserRouter } from 'react-router'
import { HarpLayout } from '@/components/layout/HarpLayout'
import { SimpleHarpLayout } from '@/components/layout/SimpleHarpLayout'
import { VslFunnelLayout } from '@/components/layout/VslFunnelLayout'
import { SamZiaLayout } from '@/components/layout/SamZiaLayout'

// Lazy load pages
import { HomePage } from '@/pages/harp/HomePage'
import { ConfirmationPage } from '@/pages/harp/ConfirmationPage'
import { ContactPage } from '@/pages/harp/ContactPage'
import { RefundPolicyPage } from '@/pages/harp/RefundPolicyPage'
import { TermsPage } from '@/pages/harp/TermsPage'
import { TrainingPage } from '@/pages/harp/TrainingPage'
import { WatchPage } from '@/pages/harp/WatchPage'
import { ApplyPage } from '@/pages/harp/ApplyPage'
import { CallConfirmedPage } from '@/pages/harp/CallConfirmedPage'
import { SamZiaLandingPage } from '@/pages/sam-zia/LandingPage'
import { SamZiaVslApplyPage } from '@/pages/sam-zia/VslApplyPage'
import { SamZiaCallConfirmedPage } from '@/pages/sam-zia/CallConfirmedPage'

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
  {
    path: 'sam_zia_funnel',
    element: <SamZiaLayout />,
    children: [
      { index: true, element: <SamZiaLandingPage /> },
      { path: 'vsl-apply', element: <SamZiaVslApplyPage /> },
      { path: 'call-confirmed', element: <SamZiaCallConfirmedPage /> },
    ],
  },
])
