const RouteLoadingSkeleton = () => {
  const cardCount = 6

  return (
    <div
      aria-busy="true"
      className="mx-auto max-w-site px-4 py-10 sm:px-6 lg:px-8 lg:py-16"
    >
      <p className="sr-only" role="status">
        Loading
      </p>
      <div className="mb-10 flex max-w-2xl animate-pulse flex-col gap-3">
        <div className="h-12 w-2/3 bg-60"></div>
        <div className="h-5 w-full bg-60"></div>
        <div className="h-5 w-4/5 bg-60"></div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from(Array(cardCount).keys()).map((i) => (
          <div key={i} className="flex animate-pulse flex-col gap-3">
            <div className="aspect-[4/3] w-full bg-60"></div>
            <div className="h-7 w-1/2 bg-60"></div>
            <div className="h-5 w-1/4 bg-60"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

const ItemCardSkeleton = () => {
  const list = []
  for (let i = 0; i < 6; i++) {
    list.push(
      <div
        key={i}
        className="flex w-full animate-pulse flex-col border border-60 bg-white"
      >
        <div className="aspect-[4/3] w-full bg-60"></div>
        <div className="flex flex-col gap-3 p-5">
          <div className="h-7 w-2/3 bg-60"></div>
          <div className="h-5 w-1/4 bg-60"></div>
          <div className="h-4 w-full bg-60"></div>
          <div className="mt-4 h-12 w-full bg-60"></div>
          <div className="h-12 w-full bg-60"></div>
        </div>
      </div>
    )
  }
  return list
}

const DeleteCardSkeleton = () => {
  const list = []
  for (let i = 0; i < 7; i++) {
    list.push(
      <li key={i} className="flex flex-col justify-end gap-1 p-4">
        <div className="space-y-2 object-bottom">
          <div className="h-5 w-20 animate-pulse bg-60"></div>
          <div className="h-5 w-10 animate-pulse bg-60"></div>
          <div className="h-4 w-16 animate-pulse bg-60"></div>
        </div>
        <div className="size-60 animate-pulse bg-60"></div>
      </li>
    )
  }
  return <ul className="flex flex-wrap gap-10">{list}</ul>
}

export { DeleteCardSkeleton, ItemCardSkeleton, RouteLoadingSkeleton }
