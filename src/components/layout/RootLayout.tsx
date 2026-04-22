import { lazy, Suspense } from 'react'
import { Outlet } from 'react-router'

// Sanity Presentation click-to-edit overlay. Only loads when the site is framed by the Studio,
// so public users never pay for the SDK bytes. Lives inside the RouterProvider so it can
// use react-router's navigate for iframe ↔ Studio navigation sync.
const isPreview = typeof window !== 'undefined' && window.self !== window.top
const VisualEditing = isPreview
  ? lazy(() => import('@sanity/visual-editing/react-router').then(m => ({ default: m.VisualEditing })))
  : null

export function RootLayout() {
  return (
    <>
      <Outlet />
      {VisualEditing ? (
        <Suspense fallback={null}>
          <VisualEditing />
        </Suspense>
      ) : null}
    </>
  )
}
