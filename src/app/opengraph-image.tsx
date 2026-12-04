import { ImageResponse } from 'next/og';

export const alt = 'The Libya Guide — Ancient cities, UNESCO heritage & how to visit Libya';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #0c131a 0%, #151f28 60%, #1f2933 100%)',
          color: '#fafaf7',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg width="72" height="48" viewBox="0 0 72 48" fill="none" style={{ borderRadius: 8 }}>
            <rect width="72" height="12" y="0" fill="#E70013" />
            <rect width="72" height="24" y="12" fill="#000000" />
            <rect width="72" height="12" y="36" fill="#239E46" />
            <circle cx="34.5" cy="24" r="6.6" fill="#FFFFFF" />
            <circle cx="36.8" cy="24" r="5.4" fill="#000000" />
            <polygon
              points="44.2,24 41.5,24.9 41.5,27.7 39.8,25.4 37.1,26.3 38.8,24 37.1,21.7 39.8,22.6 41.5,20.3 41.5,23.1"
              fill="#FFFFFF"
            />
          </svg>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span style={{ fontSize: 32, fontStyle: 'italic', color: '#fafaf7' }}>The</span>
            <span style={{ fontSize: 38, fontWeight: 900, letterSpacing: '-0.03em', color: '#ffffff' }}>Libya Guide</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 960 }}>
          <div style={{ fontSize: 82, fontWeight: 900, lineHeight: 1.02, letterSpacing: '-0.03em' }}>
            Ancient Libya, up close.
          </div>
          <div style={{ fontSize: 28, color: 'rgba(250,250,247,0.82)', fontFamily: 'sans-serif', lineHeight: 1.4 }}>
            Leptis Magna, Sabratha, Cyrene, Ghadames &amp; the Sahara — 30 custom destination guides, photo galleries, and honest safety context.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(250,250,247,0.18)',
            paddingTop: 24,
            fontSize: 20,
            fontFamily: 'sans-serif',
            color: 'rgba(250,250,247,0.72)',
          }}
        >
          <span>thelibyaguide.com</span>
          <span>5 UNESCO World Heritage Sites · Independent Editorial Guide</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
