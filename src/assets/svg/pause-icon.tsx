interface PauseIconProps {
  className?: string
}

const PauseIcon = ({ className }: PauseIconProps) => {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M7 5h3v14H7zM14 5h3v14h-3z" />
    </svg>
  )
}

export default PauseIcon
