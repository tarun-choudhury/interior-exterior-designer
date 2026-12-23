import type { Metadata } from 'next'
import { ReactNode } from 'react'

// robots.txt leaves these pages open on purpose, a blocked page can't show Google its noindex
export const metadata: Metadata = {
  title: 'Admin',
  description: 'Staff pages for Interior Exterior Designer.',
  robots: { index: false, follow: false }
}

const AdminLayout = ({ children }: { children: ReactNode }) => {
  return children
}

export default AdminLayout
