import { readFileSync } from 'fs'
import { join } from 'path'

export const alt = 'TRUEVERA — Recruitment OS'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const dynamic = 'force-dynamic'

export default async function Image() {
  if (process.env.NODE_ENV === 'development') {
    return new Response(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
        <rect width="1200" height="630" fill="#0A0F1E"/>
        <g transform="translate(600, 315)" text-anchor="middle">
          <text y="-20" font-family="sans-serif" font-size="72" font-weight="700" fill="white" letter-spacing="4">
            TRUE<tspan fill="#C9A84C">VERA</tspan>
          </text>
          <text y="40" font-family="sans-serif" font-size="24" fill="rgba(255,255,255,0.5)" letter-spacing="1">
            The Operating System for Recruitment Agencies
          </text>
          <rect x="-30" y="80" width="60" height="3" fill="#C9A84C" rx="2"/>
        </g>
      </svg>`,
      {
        headers: {
          'Content-Type': 'image/svg+xml',
        },
      }
    )
  }

  const { ImageResponse } = await import('next/og')
  const fontData = readFileSync(join(process.cwd(), 'app/fonts/GeistVF.woff'))

  return new ImageResponse(
    (
      <div style={{
        background: '#0A0F1E',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px',
        fontFamily: 'Geist'
      }}>
        <div style={{
          fontSize: 72,
          fontWeight: 700,
          letterSpacing: '4px',
          color: 'white',
          marginBottom: '16px'
        }}>
          TRUE<span style={{ color: '#C9A84C' }}>VERA</span>
        </div>
        <div style={{
          fontSize: 24,
          color: 'rgba(255,255,255,0.5)',
          textAlign: 'center',
          maxWidth: '700px',
          lineHeight: 1.5
        }}>
          The Operating System for Recruitment Agencies
        </div>
        <div style={{
          marginTop: '40px',
          width: '60px',
          height: '3px',
          background: '#C9A84C',
          borderRadius: '2px'
        }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'Geist',
          data: fontData,
          style: 'normal',
        }
      ]
    }
  )
}
