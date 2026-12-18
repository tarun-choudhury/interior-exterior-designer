'use client'
import Link from 'next/link'

import Button from '@/common/button'

interface ErrorProps {
  retry: () => void
}

const CategoryError = ({ retry }: ErrorProps) => {
  return (
    <div className="flex h-96 min-h-80 w-full flex-col items-center justify-center gap-10 p-10 text-center md:h-[calc(100vh-30rem)] lg:h-[calc(100vh-38rem)] xl:h-[calc(100vh-26rem)] xl:gap-6">
      <h1 className="xl:text-3xl">Couldn&apos;t load the items</h1>
      <p className="text-xs xl:text-xl">
        Something went wrong on our side, please try again in a moment...
      </p>
      <Button
        loading={false}
        onclick={() => {
          retry()
        }}
        text="Try Again"
        type="button"
        width={12}
      />
      <Link
        className="animate-pulse text-30 underline underline-offset-8"
        href="/catalogue"
      >
        Return to Catalogue
      </Link>
    </div>
  )
}

export default CategoryError
