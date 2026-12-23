import Link from 'next/link'
import { ReactNode } from 'react'

interface LinkButtonProps {
  href: string
  text: string
  variant: 'primary' | 'secondary'
  icon?: ReactNode
  external?: boolean
  full?: boolean
}

// Looks like the common Button, which renders a <button> and can't sit inside a link
const LinkButton = ({
  href,
  text,
  variant,
  icon,
  external,
  full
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
    <div className={`inline-block pb-1 pr-1 ${full && 'w-full'}`}>
      <Link
        className="group/button relative block min-h-12"
        href={href}
        rel={rel}
        target={target}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-x-1 translate-y-1 border border-60-dark"
        ></span>
        <span className="relative flex min-h-12 w-full items-center justify-center gap-2 bg-30 px-6 py-2 text-base font-medium text-white transition-all group-hover/button:bg-30-dark group-active/button:translate-x-1 group-active/button:translate-y-1 motion-safe:group-hover/button:translate-x-1 motion-safe:group-hover/button:translate-y-1">
          {icon}
          {text}
        </span>
      </Link>
    </div>
  )
}

export default LinkButton
