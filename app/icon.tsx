import { readFileSync } from 'fs'
import { join } from 'path'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'
export const dynamic = 'force-dynamic'

export default async function Icon() {
  if (process.env.NODE_ENV === 'development') {
    return new Response(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
        <rect width="32" height="32" rx="6" fill="#0A0F1E"/>
        <text x="16" y="21" font-family="sans-serif" font-size="14" font-weight="bold" fill="#C9A84C" text-anchor="middle" letter-spacing="1">TV</text>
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
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '6px'
      }}>
        <span style={{
          fontSize: 14,
          fontWeight: 700,
          color: '#C9A84C',
          letterSpacing: '1px',
          fontFamily: 'Geist'
        }}>
          TV
        </span>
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
