import Image from 'next/image'
import Link from 'next/link'

import ArrowRightIcon from '@/assets/svg/arrow-right-icon'

interface OptionProps {
  categoryName: string
  link: string
  heading?: 'h2' | 'h3'
}

const Option = ({ categoryName, link, heading = 'h2' }: OptionProps) => {
  const Heading = heading

  return (
    <Link
      className="group flex flex-col gap-3 transition-transform duration-300 motion-safe:hover:-translate-y-1"
      href={`/catalogue/${link}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-60">
        <Image
          fill
          alt=""
          className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
          src={`/catalogue images/${categoryName}.webp`}
        />
      </div>
      <Heading className="flex items-center justify-between gap-2 font-serif text-xl font-semibold transition-colors duration-300 group-hover:text-30 sm:text-2xl">
        {categoryName}
        <ArrowRightIcon className="size-4 shrink-0 text-30 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
      </Heading>
    </Link>
  )
}

export default Option
