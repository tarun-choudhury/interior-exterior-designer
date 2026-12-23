import Image from 'next/image'
import Link from 'next/link'

import ArrowRightIcon from '@/assets/svg/arrow-right-icon'

interface CategoryTileProps {
  title: string
  link: string
  first: boolean
  row: number
  focus?: string
}

const CategoryTile = ({
  title,
  link,
  first,
  row,
  focus
}: CategoryTileProps) => {
  return (
    <li
      className={`h-44 md:h-64 lg:h-[var(--tall)] lg:max-h-[28rem] lg:min-h-72 ${first && 'max-md:col-span-2 max-md:h-52'}`}
    >
      <Link
        className="door relative block h-full focus-visible:outline-none"
        href={`/catalogue/${link}`}
      >
        {/* The panel is wider than its tile, the clip path hides the extra until it slides open */}
        <div className="door-panel pointer-events-none absolute inset-y-0 bg-60-dark">
          <Image
            fill
            alt=""
            className="door-photo object-cover"
            fetchPriority={first && row === 0 ? 'high' : undefined}
            loading={row === 1 ? 'eager' : undefined}
            preload={row === 0}
            sizes={
              first
                ? '(max-width: 768px) 110vw, 60vw'
                : '(max-width: 768px) 70vw, 60vw'
            }
            src={`/catalogue images/${title}.webp`}
            style={{ objectPosition: focus }}
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-60-dark via-60-dark/70 to-transparent md:h-32 lg:h-36"></div>
          <div className="door-title absolute inset-x-0 bottom-0">
            <h2 className="door-name door-text pb-3 font-serif text-xl font-semibold leading-tight text-white min-[375px]:text-2xl sm:pb-4 lg:text-3xl">
              {title}
            </h2>
            <p className="door-text flex h-12 items-center gap-2 bg-30 font-medium text-white">
              See designs
              <ArrowRightIcon className="size-4" />
            </p>
          </div>
        </div>
      </Link>
    </li>
  )
}

export default CategoryTile
