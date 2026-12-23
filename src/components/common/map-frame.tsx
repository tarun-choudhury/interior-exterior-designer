import { default as data } from '@/assets/json/about-us.json'

interface MapFrameProps {
  className?: string
}

const MapFrame = ({ className }: MapFrameProps) => {
  return (
    <div className={`flex pb-2 pr-2 ${className}`}>
      <div className="relative flex w-full">
        {/* The offset rule from the site button, with a white mount like a framed print */}
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-x-2 translate-y-2 border border-60-dark"
        ></span>
        <div className="relative flex w-full border-2 border-30 bg-white p-2">
          <iframe
            className="min-h-80 w-full bg-60"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={data.contact.mapEmbed}
            title="Map showing Interior Exterior Designer in Krishnapur, Kolkata"
          ></iframe>
        </div>
      </div>
    </div>
  )
}

export default MapFrame
