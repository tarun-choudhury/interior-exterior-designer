'use client'
import { type EmblaCarouselType } from 'embla-carousel'
import AutoScroll from 'embla-carousel-auto-scroll'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import jsonData from '@/assets/json/work.json'
import ArrowRightIcon from '@/assets/svg/arrow-right-icon'
import PauseIcon from '@/assets/svg/pause-icon'
import PlayIcon from '@/assets/svg/play-icon'
import useReducedMotion from '@/hooks/use-reduced-motion'

// How far each photo drifts inside its frame while the carousel moves
const TWEEN_FACTOR_BASE = 0.2

const HeroCarousel = () => {
  const slides = jsonData.slides
  const reducedMotion = useReducedMotion()
  // null until the visitor uses the button, so reduced motion decides the default
  const [choice, setChoice] = useState<boolean | null>(null)
  const playing = choice ?? !reducedMotion
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { dragFree: true, loop: true },
    [AutoScroll({ playOnInit: false, speed: 1 })]
  )

  // Dragging stops the scroll, so start it again once the carousel settles
  useEffect(() => {
    if (!emblaApi) return

    const handlePlay = () => {
      const autoScroll = emblaApi.plugins().autoScroll
      if (playing) autoScroll.play()
      else autoScroll.stop()
    }

    handlePlay()
    emblaApi.on('reInit', handlePlay).on('settle', handlePlay)
    return () => {
      emblaApi.off('reInit', handlePlay).off('settle', handlePlay)
    }
  }, [emblaApi, playing])

  useEffect(() => {
    if (!emblaApi || reducedMotion) return

    const layers = emblaApi
      .slideNodes()
      .map((slide) => slide.querySelector('[data-parallax]') as HTMLElement)

    const tweenParallax = (emblaApi: EmblaCarouselType) => {
      const engine = emblaApi.internalEngine()
      const scrollProgress = emblaApi.scrollProgress()
      const snaps = emblaApi.scrollSnapList()
      const tweenFactor = TWEEN_FACTOR_BASE * snaps.length

      snaps.forEach((scrollSnap, snapIndex) => {
        engine.slideRegistry[snapIndex].forEach((slideIndex) => {
          let diffToTarget = scrollSnap - scrollProgress
          engine.slideLooper.loopPoints.forEach((loopItem) => {
            const target = loopItem.target()
            if (slideIndex !== loopItem.index || target === 0) return
            if (target < 0) diffToTarget = scrollSnap - (1 + scrollProgress)
            else diffToTarget = scrollSnap + (1 - scrollProgress)
          })

          const translate = diffToTarget * (-1 * tweenFactor) * 100
          layers[slideIndex].style.transform = `translateX(${translate}%)`
        })
      })
    }

    tweenParallax(emblaApi)
    emblaApi.on('reInit', tweenParallax).on('scroll', tweenParallax)
    return () => {
      emblaApi.off('reInit', tweenParallax).off('scroll', tweenParallax)
      layers.forEach((layer) => {
        layer.style.transform = ''
      })
    }
  }, [emblaApi, reducedMotion])

  return (
    <section
      aria-label="Photos of rooms and furniture"
      aria-roledescription="carousel"
    >
      <div
        ref={emblaRef}
        className="cursor-grab overflow-hidden active:cursor-grabbing"
      >
        <ul className="-ml-4 flex h-[calc(100svh-9rem)] min-h-56 touch-pan-y touch-pinch-zoom md:h-[calc(100svh-7.5rem)] lg:ml-[-1.6rem] lg:min-h-[28rem]">
          {slides.map((slide) => (
            <li
              key={slide.index}
              aria-label={`${slide.index} of ${slides.length}`}
              aria-roledescription="slide"
              className="min-w-0 shrink-0 grow-0 basis-4/5 pl-4 sm:basis-5/12 lg:basis-1/4 lg:pl-[1.6rem]"
            >
              <div className="h-full overflow-hidden bg-60">
                <div data-parallax className="flex h-full justify-center">
                  <div className="relative h-full shrink-0 grow-0 basis-[calc(150%+2rem)] lg:basis-[calc(150%+3.2rem)]">
                    <Image
                      fill
                      alt={slide.alt}
                      className="object-cover"
                      fetchPriority={slide.index === 1 ? 'high' : undefined}
                      preload={slide.index === 1}
                      sizes="(max-width: 640px) max(125vw, 55vh), (max-width: 1024px) max(65vw, 60vh), max(40vw, 67vh)"
                      src={`/hero carousal images/${slide.index}.webp`}
                    />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {/* On phones both controls stay left, the floating WhatsApp button sits on the right */}
      <div className="mx-auto flex h-20 max-w-site items-center gap-1 px-4 sm:px-6 md:h-14 md:justify-between lg:px-8">
        <button
          aria-label={playing ? 'Pause moving photos' : 'Play moving photos'}
          className="-ml-3 flex size-11 items-center justify-center text-30-light transition-colors hover:text-30 md:order-2 md:-mr-3 md:ml-0"
          type="button"
          onClick={() => {
            setChoice(!playing)
          }}
        >
          {playing ? (
            <PauseIcon className="size-5" />
          ) : (
            <PlayIcon className="size-5" />
          )}
        </button>
        <Link
          className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-30 transition-colors hover:text-30-dark"
          href="/catalogue"
        >
          <span>
            <span className="hidden md:inline">Browse the full </span>
            <span className="capitalize md:normal-case">catalogue</span>
          </span>
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1 max-[359px]:hidden" />
        </Link>
      </div>
    </section>
  )
}

export default HeroCarousel
