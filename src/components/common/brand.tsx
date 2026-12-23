import Link from 'next/link'

interface BrandProps {
  onclick: () => void
}

const Brand = ({ onclick }: BrandProps) => {
  return (
    <Link
      className="brand relative block py-2 font-serif text-xl font-semibold text-60-dark sm:text-2xl"
      href="/"
      onClick={onclick}
    >
      <span className="brand-name">Interior Exterior Designer</span>
      {/* A dimension line from the drawings, one tick stays and the other measures the name */}
      <span
        aria-hidden="true"
        className="brand-measure absolute inset-x-0 bottom-0.5 h-2 border-l border-30"
      >
        <span className="brand-line absolute inset-x-0 top-1/2 h-px bg-30"></span>
        <span className="brand-tick absolute inset-0 border-r border-30"></span>
      </span>
    </Link>
  )
}

export default Brand
