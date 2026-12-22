interface PlayIconProps {
  className?: string
}

const PlayIcon = ({ className }: PlayIconProps) => {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

export default PlayIcon
