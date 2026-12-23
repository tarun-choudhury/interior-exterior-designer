import TrustedBy from './trusted-by'

const TrustStrip = () => {
  const facts = [
    { value: '18+ years', label: 'of furniture and interior work' },
    { value: 'Free delivery', label: 'within a 30 km radius' },
    { value: 'Made to measure', label: 'designed with you, for your room' }
  ]

  return (
    <section
      aria-labelledby="trust-title"
      className="border-y border-60 bg-white"
    >
      <div className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="sr-only" id="trust-title">
          Why people trust us
        </h2>
        <ul className="grid divide-y divide-60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {facts.map((fact) => (
            <li
              key={fact.value}
              className="flex flex-col gap-1 py-6 sm:px-4 sm:py-2 sm:first:pl-0 sm:last:pr-0 lg:px-6 xl:px-10"
            >
              <p className="font-serif text-3xl font-semibold text-30 sm:text-2xl md:text-3xl lg:text-4xl">
                {fact.value}
              </p>
              <p className="text-balance text-30-light">{fact.label}</p>
            </li>
          ))}
        </ul>
        <TrustedBy />
      </div>
    </section>
  )
}

export default TrustStrip
