import Image from 'next/image'

interface PhotoProps {
  alt: string
  sizes: string
  src: string
  className?: string
  entrance?: 'open' | 'settle' | 'load'
  preload?: boolean
}

// Zooms only while the photo itself is hovered, open and settle need a Reveal around them
const Photo = ({
  alt,
  sizes,
  src,
  className = '',
  entrance,
  preload
}: PhotoProps) => {
  return (
    <div
      className={`${entrance === 'open' && 'photo-open reveal-item'} ${entrance === 'settle' && 'photo-settle reveal-item'} ${entrance === 'load' && 'photo-load'} relative overflow-hidden bg-60 ${className}`}
    >
      <Image
        fill
        alt={alt}
        className="object-cover transition-transform duration-300 motion-safe:hover:scale-105"
        fetchPriority={preload ? 'high' : undefined}
        preload={preload}
        sizes={sizes}
        src={src}
      />
    </div>
  )
}

export default Photo
