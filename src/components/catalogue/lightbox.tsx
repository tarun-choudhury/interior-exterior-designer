import Image from 'next/image'
import { KeyboardEvent, TouchEvent, useEffect, useRef } from 'react'

import ChevronLeftIcon from '@/assets/svg/chevron-left-icon'
import ChevronRightIcon from '@/assets/svg/chevron-right-icon'
import XClose from '@/assets/svg/x-close'

interface LightboxProps {
  lightbox: boolean
  setLightbox: (value: boolean) => void
  images: string[]
  index: number
  setIndex: (index: number) => void
  title: string
}

const Lightbox = ({
  lightbox,
  setLightbox,
  images,
  index,
  setIndex,
  title
}: LightboxProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStart = useRef<number | null>(null)
  const count = images.length

  // A modal dialog keeps Tab inside it, focus goes back to the photo button on close
  useEffect(() => {
    if (!lightbox) return
    const trigger = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    dialogRef.current?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      trigger?.focus()
    }
  }, [lightbox])

  const handlePrev = () => {
    setIndex((index - 1 + count) % count)
  }

  const handleNext = () => {
    setIndex((index + 1) % count)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (count < 2) return
    if (e.key === 'ArrowLeft') handlePrev()
    else if (e.key === 'ArrowRight') handleNext()
  }

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null || count < 2) return
    const distance = e.changedTouches[0].clientX - touchStart.current
    touchStart.current = null
    if (distance > 50) handlePrev()
    else if (distance < -50) handleNext()
  }

  return (
    <>
      {lightbox && (
        <dialog
          ref={dialogRef}
          aria-label={`Photos of ${title}`}
          className="fixed inset-0 m-0 flex size-full max-h-none max-w-none flex-col bg-black/95 p-0 text-white backdrop:bg-black/80"
          onCancel={(e) => {
            e.preventDefault()
            setLightbox(false)
          }}
          onKeyDown={handleKeyDown}
        >
          <div className="flex items-center justify-between gap-4 p-4">
            <div className="min-w-0">
              <p className="truncate font-serif text-xl font-semibold">
                {title}
              </p>
              <p aria-live="polite" className="text-sm text-white/80">
                Photo {index + 1} of {count}
              </p>
            </div>
            <button
              aria-label="Close photos"
              className="flex size-12 shrink-0 items-center justify-center text-white transition-colors hover:bg-white/10"
              type="button"
              onClick={() => {
                setLightbox(false)
              }}
            >
              <XClose stroke="stroke-current" />
            </button>
          </div>

          <div
            className="relative flex-1 touch-pan-y"
            onTouchEnd={handleTouchEnd}
            onTouchStart={(e: TouchEvent<HTMLDivElement>) => {
              touchStart.current = e.touches[0].clientX
            }}
          >
            <Image
              fill
              alt={`${title}, photo ${index + 1} of ${count}`}
              className="object-contain"
              quality={100}
              sizes="100vw"
              src={images[index]}
            />
            {count > 1 && (
              <>
                <button
                  aria-label="Previous photo"
                  className="absolute left-2 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center bg-black/60 text-white transition-colors hover:bg-black/80 sm:left-4"
                  type="button"
                  onClick={handlePrev}
                >
                  <ChevronLeftIcon className="size-6" />
                </button>
                <button
                  aria-label="Next photo"
                  className="absolute right-2 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center bg-black/60 text-white transition-colors hover:bg-black/80 sm:right-4"
                  type="button"
                  onClick={handleNext}
                >
                  <ChevronRightIcon className="size-6" />
                </button>
              </>
            )}
          </div>

          {count > 1 && (
            <ul className="flex justify-center gap-2 overflow-x-auto p-4">
              {images.map((image, i) => (
                <li key={image + i} className="shrink-0">
                  <button
                    aria-current={i === index ? 'true' : undefined}
                    aria-label={`Show photo ${i + 1}`}
                    className={`relative block size-14 overflow-hidden outline-offset-2 ${i === index ? 'ring-2 ring-white' : 'opacity-60 hover:opacity-100'}`}
                    type="button"
                    onClick={() => {
                      setIndex(i)
                    }}
                  >
                    <Image
                      fill
                      alt=""
                      className="object-cover"
                      sizes="3.5rem"
                      src={image}
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </dialog>
      )}
    </>
  )
}

export default Lightbox
