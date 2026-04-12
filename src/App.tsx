import { lazy, Suspense } from 'react'
import { RouterProvider } from 'react-router'
import { router } from './router'

const Analytics = lazy(() => import('@vercel/analytics/react').then(m => ({ default: m.Analytics })))

export function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Suspense fallback={null}>
        <Analytics />
      </Suspense>
    </>
  )
}
