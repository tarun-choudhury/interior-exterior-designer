'use client'
import AutoScroll from 'embla-carousel-auto-scroll'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import jsonData from '@/assets/json/work.json'
import ArrowRightIcon from '@/assets/svg/arrow-right-icon'
import ChevronLeftIcon from '@/assets/svg/chevron-left-icon'
import ChevronRightIcon from '@/assets/svg/chevron-right-icon'

const WorkCarousel = () => {
  const slides = jsonData.slides
  const [playing, setPlaying] = useState(false)
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: 'start', dragFree: true, loop: true },
    [
      AutoScroll({
        playOnInit: false,
        speed: 0.6,
        stopOnFocusIn: true,
        stopOnInteraction: true,
        stopOnMouseEnter: true
      })
    ]
  )

  // Only scroll by itself when the visitor hasn't asked for reduced motion
  useEffect(() => {
    if (!emblaApi) return
    const autoScroll = emblaApi.plugins().autoScroll
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const handlePlay = () => {
      setPlaying(true)
    }
    const handleStop = () => {
      setPlaying(false)
    }
    const handleMotionChange = () => {
      if (reducedMotion.matches) autoScroll.stop()
    }

    emblaApi.on('autoScroll:play', handlePlay).on('autoScroll:stop', handleStop)
    reducedMotion.addEventListener('change', handleMotionChange)
    if (!reducedMotion.matches) autoScroll.play()

    return () => {
      emblaApi
        .off('autoScroll:play', handlePlay)
        .off('autoScroll:stop', handleStop)
      reducedMotion.removeEventListener('change', handleMotionChange)
    }
  }, [emblaApi])

  const handleToggle = () => {
    const autoScroll = emblaApi?.plugins().autoScroll
    if (!autoScroll) return
    if (autoScroll.isPlaying()) autoScroll.stop()
    else autoScroll.play()
  }

  return (
    <section
      aria-labelledby="work-title"
      aria-roledescription="carousel"
      className="py-16"
    >
      <div className="mx-auto mb-8 flex max-w-site flex-col gap-4 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <h2
            className="font-serif text-3xl font-semibold sm:text-4xl"
            id="work-title"
          >
            From our portfolio
          </h2>
          <p className="text-30-light">
            A look at the kinds of rooms and finishes we work on.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            aria-label="Previous photos"
            className="flex size-12 items-center justify-center border border-60-dark transition-colors hover:bg-60"
            type="button"
            onClick={() => {
              emblaApi?.scrollPrev()
            }}
          >
            <ChevronLeftIcon className="size-5" />
          </button>
          <button
            aria-label="Next photos"
            className="flex size-12 items-center justify-center border border-60-dark transition-colors hover:bg-60"
            type="button"
            onClick={() => {
              emblaApi?.scrollNext()
            }}
          >
            <ChevronRightIcon className="size-5" />
          </button>
          <button
            className="min-h-12 px-3 text-sm font-medium text-30 underline underline-offset-4 hover:text-30-dark"
            type="button"
            onClick={handleToggle}
          >
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>
      <div ref={emblaRef} className="overflow-hidden px-4 sm:px-6 lg:px-8">
        <ul className="-ml-4 flex touch-pan-y">
          {slides.map((slide) => (
            <li
              key={slide.index}
              aria-label={`${slide.index} of ${slides.length}`}
              aria-roledescription="slide"
              className="min-w-0 shrink-0 grow-0 basis-4/5 pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
            >
              <div className="relative aspect-[3/4] bg-60">
                <Image
                  fill
                  alt={slide.alt}
                  className="object-cover"
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  src={`/hero carousal images/${slide.index}.webp`}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-8 max-w-site px-4 sm:px-6 lg:px-8">
        <Link
          className="inline-flex min-h-12 items-center gap-2 font-medium text-30 underline underline-offset-4 hover:text-30-dark"
          href="/catalogue"
        >
          Browse the full catalogue
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </section>
  )
}

export default WorkCarousel
