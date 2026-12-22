import { ImageResponse } from 'next/og'

export const alt = 'Krushna Bhutare – Aspiring Data Scientist & ML Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#08090D',
          backgroundImage:
            'radial-gradient(circle at 80% 30%, rgba(139,92,246,0.35), transparent 50%), radial-gradient(circle at 10% 90%, rgba(34,211,238,0.18), transparent 45%)',
          color: '#F8FAFC',
        }}
      >
        <div style={{ display: 'flex', fontSize: 40, fontWeight: 700 }}>
          KB<span style={{ color: '#8B5CF6' }}>.</span>
        </div>
        <div style={{ display: 'flex', marginTop: 40, fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
          Krushna Bhutare
        </div>
        <div style={{ display: 'flex', marginTop: 16, fontSize: 40, color: '#22D3EE' }}>
          Aspiring Data Scientist · ML Developer
        </div>
        <div style={{ display: 'flex', marginTop: 32, fontSize: 28, color: '#94A3B8' }}>
          Python · Machine Learning · Data Analysis · FastAPI
        </div>
      </div>
    ),
    size,
  )
}
