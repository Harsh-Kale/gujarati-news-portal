import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/config';

export const alt = siteConfig.nameEn;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Default OG font is Latin-only, so the card uses the English name.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#f9f7f3', borderBottom: '24px solid #7a1f1f' }}>
        <div style={{ fontSize: 96, fontWeight: 700, color: '#7a1f1f' }}>{siteConfig.nameEn}</div>
        <div style={{ fontSize: 40, color: '#44403c', marginTop: 16 }}>Gujarati news · Ahmedabad · Surat · Vadodara · Rajkot</div>
      </div>
    ),
    size,
  );
}
