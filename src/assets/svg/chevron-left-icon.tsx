interface ChevronLeftIconProps {
  className?: string
}

const ChevronLeftIcon = ({ className }: ChevronLeftIconProps) => {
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
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

export default ChevronLeftIcon
