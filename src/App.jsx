import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './layout/app-layout'
import LandingPage from './pages/landing'
import Onboarding from './pages/Onborading'
import JobListing from './pages/JobListing'
import JobPage from './pages/JobPage'
import PostJob from './pages/PostJob'
import SavedJobs from './pages/SaveJobs'
import MyJobs from './pages/MyJobs'
import './App.css'
import { ThemeProvider } from './components/theme-provider'
import ProtectedRoute from './components/protected-route'

  const router = createBrowserRouter([
    {
      element : <AppLayout />,
      children : [
        {
          path: '/',
          element : <LandingPage />
        },
        {
          path: '/onboarding',
          element: (
            <ProtectedRoute>
          <Onboarding />
          </ProtectedRoute>
          )
         
        },
         {
          path: '/jobs',
          element : (
            <ProtectedRoute>
              <JobListing />
            </ProtectedRoute>
          )

        },
         {
          path: '/jobs/:id',
          element : (
            <ProtectedRoute>
              <JobPage />
            </ProtectedRoute>
          )
        },
         {
          path: '/post-job',
          element : (
            <ProtectedRoute>
              <PostJob />
            </ProtectedRoute>
          )
        },
         {
          path: '/saved-jobs',
          element : (
            <ProtectedRoute>
              <SavedJobs/>
            </ProtectedRoute>
          )
        },
         {
          path: '/my-jobs',
          element : (
            <ProtectedRoute>
              <MyJobs />
            </ProtectedRoute>
          )
        }
      ]
    }
  ])


function App  ()  {
   return  <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <RouterProvider router={router} />
    </ThemeProvider>
    
   
}

export default App
