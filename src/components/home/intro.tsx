import WardrobeElevation from '@/assets/svg/wardrobe-elevation'
import Reveal from '@/common/reveal'

const Intro = () => {
  return (
    <section className="mx-auto grid max-w-site items-center gap-12 px-4 py-12 sm:px-6 md:pb-16 md:pt-10 lg:grid-cols-[3fr_2fr] lg:gap-16 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-4 sm:gap-5">
        {/* One heading for the page, the small line says what we do and where */}
        <h1 className="flex flex-col gap-4 sm:gap-5">
          <span className="text-xs font-medium uppercase tracking-widest text-30 sm:text-sm">
            Custom furniture and interiors in Kolkata
          </span>{' '}
          <span className="text-balance font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Designing dreams, one room at a time
          </span>
        </h1>
        <p className="max-w-xl text-lg text-30-light">
          Kitchens, wardrobes, false ceilings, painting and renovation, made to
          measure for your home or office for over 18 years.
        </p>
      </div>
      <Reveal className="hidden lg:block">
        <WardrobeElevation className="drawing reveal-item w-full" />
      </Reveal>
    </section>
  )
}

export default Intro
