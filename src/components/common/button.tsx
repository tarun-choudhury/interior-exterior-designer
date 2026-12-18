interface ButtonProps {
  text: string
  width: number
  type: 'submit' | 'button'
  loading: boolean
  onclick: () => void
}

const Button = ({ text, width, type, loading, onclick }: ButtonProps) => {
  return (
    <div className="pb-1 pr-1">
      <button
        aria-busy={loading}
        className="group relative block min-h-12 disabled:cursor-wait"
        disabled={loading}
        style={{ width: width ? width + 'rem' : '100%' }}
        type={type}
        onClick={onclick}
      >
        {/* The offset rule behind the fill, the face slides onto it on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-x-1 translate-y-1 border border-60-dark"
        ></span>
        <span className="relative flex min-h-12 w-full items-center justify-center gap-2 bg-30 px-6 py-2 text-base font-medium text-white transition-all group-hover:bg-30-dark group-active:translate-x-1 group-active:translate-y-1 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:translate-y-1">
          {loading ? (
            <>
              <span aria-hidden="true" className="spinner size-4"></span>
              <span>Loading</span>
            </>
          ) : (
            text
          )}
        </span>
      </button>
    </div>
  )
}

export default Button
