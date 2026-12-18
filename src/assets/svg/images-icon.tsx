interface ImagesIconProps {
  className?: string
}

const ImagesIcon = ({ className }: ImagesIconProps) => {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect height="14" width="14" x="7" y="3" />
      <path d="M3 7v14h14" />
      <circle cx="11.5" cy="7.5" r="1.5" />
      <path d="m21 13-3-3-6 6" />
    </svg>
  )
}

export default ImagesIcon
