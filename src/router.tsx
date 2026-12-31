import { createBrowserRouter, Navigate } from 'react-router'
import { MainLayout } from './layouts/MainLayout'
import { EventCreatePage } from './pages/EventCreatePage'
import { EventDetailPage } from './pages/EventDetailPage'
import { EventEditPage } from './pages/EventEditPage'
import { EventListPage } from './pages/EventListPage'
import { NotFoundPage } from './pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <Navigate to="/su-kien" replace /> },
      { path: '/su-kien', element: <EventListPage /> },
      { path: '/su-kien/them', element: <EventCreatePage /> },
      { path: '/su-kien/:id', element: <EventDetailPage /> },
      { path: '/su-kien/:id/sua', element: <EventEditPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
