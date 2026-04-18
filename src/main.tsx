import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { ThemeProvider } from '@/features/shared/context/ThemeContext'
import { AuthProvider } from '@/features/auth/context/AuthContext'
import { SidebarProvider } from '@/context/SidebarContext'
import { TimezoneProvider } from '@/context/TimezoneContext'
import { routeTree } from '@/routes'
import './index.css'

const STALE_TIME_MS = 1000 * 60 * 5;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: STALE_TIME_MS,
      retry: 1,
    },
  },
})

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <TimezoneProvider>
        <SidebarProvider>
          <QueryClientProvider client={queryClient}>
            <AuthProvider>
              <RouterProvider router={router} />
            </AuthProvider>
          </QueryClientProvider>
        </SidebarProvider>
      </TimezoneProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
