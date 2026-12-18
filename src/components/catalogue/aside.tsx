import Link from 'next/link'

import jsonData from '@/assets/json/links.json'

interface AsideProps {
  current: string
}

const Aside = ({ current }: AsideProps) => {
  const links = jsonData.links

  return (
    <nav
      aria-label="Categories"
      className="-mx-4 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:sticky lg:top-24 lg:mx-0 lg:overflow-visible lg:px-0"
    >
      <ul className="flex gap-2 lg:flex-col lg:gap-1">
        {links.map((i) => (
          <li key={i.index} className="shrink-0">
            <Link
              aria-current={i.href === current ? 'page' : undefined}
              className={`flex min-h-11 items-center whitespace-nowrap border px-4 text-sm transition-colors lg:border-0 lg:border-l-2 lg:text-base ${i.href === current ? 'border-30 bg-30 text-white lg:bg-transparent lg:font-medium lg:text-30' : 'border-60 bg-white hover:text-30 lg:border-transparent lg:bg-transparent'}`}
              href={`/catalogue/${i.href}`}
            >
              {i.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Aside
