import { CSSProperties } from 'react'

interface WardrobeElevationProps {
  className?: string
}

// A fitted wardrobe drawn to scale, one unit is a centimetre and the labels are in millimetres
const WardrobeElevation = ({ className }: WardrobeElevationProps) => {
  const slats = Array.from({ length: 17 }, (_, i) => 67 + i * 9.5)
  const clothes = [
    { x: 97, length: 62 },
    { x: 109, length: 78 },
    { x: 121, length: 70 },
    { x: 152, length: 88 },
    { x: 164, length: 58 },
    { x: 176, length: 66 }
  ]
  const widths = [
    { from: 0, to: 80, y: 259, text: '800' },
    { from: 80, to: 200, y: 259, text: '1200' },
    { from: 200, to: 280, y: 259, text: '800' },
    { from: 0, to: 280, y: 274, text: '2800' }
  ]
  const heights = [
    { from: 0, to: 51, x: 294, text: '510' },
    { from: 51, to: 245, x: 294, text: '1940' },
    { from: 0, to: 245, x: 309, text: '2450' }
  ]
  const order = (step: number) => ({ '--draw-order': step }) as CSSProperties

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="-14 -8 336 292"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Floor, ceiling and carcass */}
      <g className="stroke-60-dark" strokeWidth="1.2" style={order(0)}>
        <path className="draw" d="M-14 245H286" pathLength="1" />
        <path className="draw" d="M0 245V0H280V245" pathLength="1" />
      </g>
      <g className="stroke-60-dark" strokeWidth="0.8" style={order(1)}>
        <path className="draw" d="M0 6H280" pathLength="1" />
        <path className="draw" d="M0 51H280" pathLength="1" />
        <path className="draw" d="M0 235H280" pathLength="1" />
        <path className="draw" d="M80 6V235" pathLength="1" />
        <path className="draw" d="M200 6V235" pathLength="1" />
        <path className="draw" d="M40 6V235" pathLength="1" />
        <path className="draw" d="M240 6V235" pathLength="1" />
        <path className="draw" d="M140 6V51" pathLength="1" />
      </g>

      {/* Shelf, drawers, louvred doors and handles */}
      <g className="stroke-30-light" strokeWidth="0.6" style={order(2)}>
        <path className="draw" d="M80 163H200" pathLength="1" />
        <path className="draw" d="M80 187H200" pathLength="1" />
        <path className="draw" d="M80 211H200" pathLength="1" />
        <path className="draw" d="M80 62H200" pathLength="1" />
        <path className="draw" d="M206 59H234V227H206Z" pathLength="1" />
        <path className="draw" d="M246 59H274V227H246Z" pathLength="1" />
        {slats.map((y) => (
          <path
            key={y}
            className="draw"
            d={`M206 ${y}H234M246 ${y}H274`}
            pathLength="1"
          />
        ))}
        {clothes.map(({ x, length }) => (
          <path
            key={x}
            className="draw"
            d={`M${x} 62V66L${x - 5} 70V${66 + length}H${x + 5}V70L${x} 66`}
            pathLength="1"
          />
        ))}
      </g>
      <g className="stroke-60-dark" strokeWidth="1.2" style={order(3)}>
        <path className="draw" d="M36.5 132V152M43.5 132V152" pathLength="1" />
        <path
          className="draw"
          d="M236.8 132V152M243.2 132V152"
          pathLength="1"
        />
        <path
          className="draw"
          d="M133 175H147M133 199H147M133 223H147"
          pathLength="1"
        />
      </g>

      {/* Dashed door swings and the dimension lines */}
      <g className="draw-late">
        <path
          className="stroke-30-light"
          d="M40 51L0 143L40 235M40 51L80 143L40 235"
          strokeDasharray="4 3"
          strokeWidth="0.5"
        />
        <g className="stroke-30" strokeWidth="0.6">
          {widths.map(({ from, to, y }) => (
            <path
              key={y + from}
              d={`M${from} ${y}H${to}M${from} ${y - 4}V${y + 4}M${to} ${y - 4}V${y + 4}M${from - 2} ${y + 2}L${from + 2} ${y - 2}M${to - 2} ${y + 2}L${to + 2} ${y - 2}`}
            />
          ))}
          {heights.map(({ from, to, x }) => (
            <path
              key={x + from}
              d={`M${x} ${from}V${to}M${x - 4} ${from}H${x + 4}M${x - 4} ${to}H${x + 4}M${x - 2} ${from + 2}L${x + 2} ${from - 2}M${x - 2} ${to + 2}L${x + 2} ${to - 2}`}
            />
          ))}
        </g>
        <g className="fill-30 text-[6.5px] font-medium" textAnchor="middle">
          {widths.map(({ from, to, y, text }) => (
            <text key={y + from} x={(from + to) / 2} y={y - 2.5}>
              {text}
            </text>
          ))}
          {heights.map(({ from, to, x, text }) => (
            <text
              key={x + from}
              transform={`translate(${x - 2.5} ${(from + to) / 2}) rotate(-90)`}
            >
              {text}
            </text>
          ))}
        </g>
      </g>
    </svg>
  )
}

export default WardrobeElevation
