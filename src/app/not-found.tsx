import type { Metadata } from 'next'
import Link from 'next/link'

import BackButton from '@/common/back-button'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'This page does not exist or has moved.',
  robots: { index: false }
}

const NotFound = () => {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-5 px-4 py-20 sm:px-6 lg:py-28">
      <p className="text-sm font-medium uppercase tracking-widest text-30">
        Page not found
      </p>
      <h1 className="font-serif text-4xl font-semibold sm:text-5xl">
        This room doesn&apos;t seem to exist
      </h1>
      <p className="text-lg text-30-light">
        The page may have moved, or the link may have a typo. Our catalogue and
        contact details are a click away.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <BackButton />
        <Link
          className="inline-flex min-h-12 items-center text-30 underline underline-offset-4 hover:text-30-dark"
          href="/"
        >
          Go to the home page
        </Link>
      </div>
    </div>
  )
}

export default NotFound
