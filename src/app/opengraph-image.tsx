import { ImageResponse } from 'next/og'

export const alt =
  'Interior Exterior Designer, custom furniture and interiors in Kolkata'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const OgImage = () => {
  return new ImageResponse(
    <div
      style={{
        background: '#FAF7F2',
        color: '#2A211C',
        display: 'flex',
        height: '100%',
        padding: 48,
        width: '100%'
      }}
    >
      <div
        style={{
          border: '2px solid #8A3A3E',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          justifyContent: 'space-between',
          padding: '64px 72px',
          width: '100%'
        }}
      >
        <div style={{ display: 'flex', fontSize: 32, letterSpacing: 4 }}>
          KOLKATA · OVER 18 YEARS OF EXPERIENCE
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ color: '#8A3A3E', display: 'flex', fontSize: 72 }}>
            Interior Exterior Designer
          </div>
          <div style={{ display: 'flex', fontSize: 40 }}>
            Designing Dreams, One Room at a Time
          </div>
        </div>
        <div
          style={{
            color: '#6B5E55',
            display: 'flex',
            fontSize: 28,
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex' }}>
            Custom furniture · Interiors · Painting · Renovation
          </div>
          <div style={{ display: 'flex' }}>interior-designers.in</div>
        </div>
      </div>
    </div>,
    size
  )
}

export default OgImage
