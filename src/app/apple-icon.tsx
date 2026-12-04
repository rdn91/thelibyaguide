import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#000000',
          borderRadius: 36,
          overflow: 'hidden',
        }}
      >
        <svg width="180" height="180" viewBox="0 0 64 64" fill="none">
          <rect width="64" height="16" y="0" fill="#E70013" />
          <rect width="64" height="32" y="16" fill="#000000" />
          <rect width="64" height="16" y="48" fill="#239E46" />
          <circle cx="30.5" cy="32" r="8.2" fill="#FFFFFF" />
          <circle cx="33.2" cy="32" r="6.7" fill="#000000" />
          <polygon
            points="42.5,32 39.2,33.1 39.2,36.5 37.2,33.7 33.9,34.8 35.9,32 33.9,29.2 37.2,30.3 39.2,27.5 39.2,30.9"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
