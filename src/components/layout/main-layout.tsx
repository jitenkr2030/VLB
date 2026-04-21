'use client'

import { Navigation } from './navigation'
import { ReactNode } from 'react'

interface MainLayoutProps {
  children: ReactNode
  className?: string
}

export function MainLayout({ children, className }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ${className}`}>
        {children}
      </main>
      <footer className="bg-muted border-t mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; 2024 LandConnect. All rights reserved.</p>
            <p className="mt-1">Discover, Control, and Manage Land Intelligently</p>
          </div>
        </div>
      </footer>
    </div>
  )
}