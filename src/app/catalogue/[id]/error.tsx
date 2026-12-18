'use client'
import Link from 'next/link'

import Button from '@/common/button'

interface ErrorProps {
  retry: () => void
}

const CategoryError = ({ retry }: ErrorProps) => {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-5 px-4 py-20 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold">
        We couldn&apos;t load these designs
      </h1>
      <p className="text-lg text-30-light">
        Something went wrong on our side. Please try again in a moment.
      </p>
      <Button
        loading={false}
        onclick={() => {
          retry()
        }}
        text="Try again"
        type="button"
        width={12}
      />
      <Link
        className="min-h-11 text-30 underline underline-offset-4 hover:text-30-dark"
        href="/catalogue"
      >
        Back to the catalogue
      </Link>
    </div>
  )
}

export default CategoryError
