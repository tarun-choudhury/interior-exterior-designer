interface MailIconProps {
  className?: string
}

const MailIcon = ({ className }: MailIconProps) => {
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
      <rect height="16" width="20" x="2" y="4" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  )
}

export default MailIcon
