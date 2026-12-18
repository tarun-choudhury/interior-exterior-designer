import { ChangeEvent } from 'react'

import SearchIcon from '@/assets/svg/search-icon'

interface SearchProps {
  search: string
  setSearch: (value: string) => void
  title: string
}

const Search = ({ search, setSearch, title }: SearchProps) => {
  return (
    <div className="w-full sm:w-72 xl:w-80">
      <label className="sr-only" htmlFor="item-search">
        Search {title} designs
      </label>
      <div className="form-icon">
        <SearchIcon />
        <input
          className="form-input"
          id="item-search"
          placeholder="Search designs"
          type="search"
          value={search}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setSearch(e.target.value)
          }
        />
      </div>
    </div>
  )
}

export default Search
