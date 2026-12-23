import Link from 'next/link'
import { ReactNode } from 'react'

interface LinkButtonProps {
  href: string
  text: string
  variant: 'primary' | 'secondary'
  icon?: ReactNode
  external?: boolean
  full?: boolean
  compact?: boolean
}

// Looks like the common Button, which renders a <button> and can't sit inside a link
const LinkButton = ({
  href,
  text,
  variant,
  icon,
  external,
  full,
  compact
}: LinkButtonProps) => {
  const target = external ? '_blank' : undefined
  const rel = external ? 'noopener noreferrer' : undefined

  if (variant === 'secondary')
    return (
      <Link
        className={`inline-flex min-h-12 items-center justify-center gap-2 border border-60-dark px-6 py-2 text-base font-medium text-60-dark transition-colors hover:bg-60 ${full && 'w-full'}`}
        href={href}
        rel={rel}
        target={target}
      >
        {icon}
        {text}
      </Link>
    )

  return (
    <div
      className={`inline-block pb-1 pr-1 ${compact && 'lg:pt-1'} ${full && 'w-full'}`}
    >
      <Link
        className="group/button relative block"
        href={href}
        rel={rel}
        target={target}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-x-1 translate-y-1 border border-60-dark"
        ></span>
        <span
          className={`${compact ? 'px-4 lg:min-h-10 lg:text-sm' : 'px-6'} relative flex min-h-12 w-full items-center justify-center gap-2 bg-30 py-2 text-base font-medium text-white transition-all group-hover/button:bg-30-dark group-active/button:translate-x-1 group-active/button:translate-y-1 motion-safe:group-hover/button:translate-x-1 motion-safe:group-hover/button:translate-y-1`}
        >
          {icon}
          {text}
        </span>
      </Link>
    </div>
  )
}

export default LinkButton
