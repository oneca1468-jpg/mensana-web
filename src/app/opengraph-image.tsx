import { ImageResponse } from 'next/og';
import { readFileSync } from 'fs';
import { join } from 'path';

export const runtime = 'edge';
export const alt = 'Mensana';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const interRegular = await fetch(new URL('../../public/fonts/Inter-Regular.woff', import.meta.url)).then(res => res.arrayBuffer());
  const interSemiBold = await fetch(new URL('../../public/fonts/Inter-SemiBold.woff', import.meta.url)).then(res => res.arrayBuffer());
  const crimsonItalic = await fetch(new URL('../../public/fonts/CrimsonText-Italic.woff', import.meta.url)).then(res => res.arrayBuffer());

  return new ImageResponse(
    (
      <div style={{
        width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column',
        background: '#0B2E4F',
        padding: '80px',
        fontFamily: 'Inter',
        color: 'white',
        position: 'relative',
      }}>
        {/* Logo lockup top-left */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <svg
            width="56"
            height="56"
            viewBox="0 0 496 497"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g transform="translate(0,497) scale(0.1,-0.1)">
              <path
                fill="#FFFFFF"
                d="M0 2485 m1920 1310 c136 -41 287 -153 365 -270 34 -51 131 -277 447 -1040 66 -159 149 -359 183 -442 72 -174 75 -160 -33 -188 -81 -20 -229 -21 -317 0 -112 26 -218 88 -310 180 -97 98 -112 124 -255 470 -61 149 -156 376 -210 505 -217 520 -310 746 -310 753 0 10 43 26 115 43 76 17 249 11 325 -11z m977 9 c137 -28 258 -97 351 -199 84 -92 100 -125 329 -680 63 -154 184 -446 269 -648 85 -203 154 -374 154 -381 0 -27 -134 -57 -250 -57 -172 0 -324 60 -453 181 -108 102 -119 123 -333 639 -59 141 -185 444 -280 674 -96 230 -174 422 -174 428 0 23 142 57 243 58 37 1 102 -6 144 -15z m-1464 -1167 c98 -45 164 -130 201 -260 9 -32 55 -153 101 -268 47 -115 85 -213 85 -218 0 -14 -105 -43 -183 -50 -217 -19 -397 49 -551 208 -94 98 -131 179 -130 286 0 60 5 92 21 127 42 91 140 174 237 199 54 14 162 2 219 -24z m177 -1417 l0 -260 -35 0 -34 0 -3 158 -3 157 -89 -127 c-49 -70 -93 -125 -96 -123 -4 3 -45 57 -91 121 l-84 117 -3 -152 -3 -151 -34 0 -35 0 0 256 c0 152 4 254 9 252 8 -2 144 -191 214 -295 12 -18 25 -33 29 -33 4 0 62 77 128 170 67 94 123 170 126 170 2 0 4 -117 4 -260z m329 22 c36 -18 65 -52 75 -88 6 -20 -3 -25 -101 -60 -59 -20 -110 -39 -113 -42 -3 -2 6 -12 19 -23 27 -22 72 -25 102 -6 17 10 22 9 35 -8 19 -26 14 -38 -27 -52 -105 -36 -203 16 -216 117 -7 52 1 82 34 121 49 58 127 75 192 41z m393 7 c34 -18 48 -70 48 -183 0 -96 -2 -105 -20 -111 -11 -3 -29 -3 -40 0 -18 6 -20 15 -20 114 0 70 -4 111 -12 119 -21 21 -58 13 -89 -17 -28 -28 -29 -33 -29 -120 l0 -91 -35 0 -35 0 0 145 0 145 30 0 c26 0 30 -4 30 -27 1 -25 2 -26 14 -11 31 42 113 61 158 37z m301 0 c37 -10 44 -22 28 -48 -8 -12 -14 -12 -41 -1 -23 10 -37 10 -55 2 -43 -20 -32 -35 56 -80 51 -25 54 -30 57 -68 5 -74 -55 -116 -142 -100 -19 4 -45 15 -58 26 -20 17 -21 20 -8 34 13 14 20 14 62 -2 44 -16 49 -16 64 0 25 24 11 44 -49 73 -86 40 -102 114 -34 155 36 22 65 25 120 9z m334 -8 c26 -16 32 -17 37 -5 3 8 19 14 36 14 l30 0 0 -145 0 -145 -35 0 c-23 0 -35 5 -35 14 0 11 -8 10 -37 -5 -66 -34 -155 -16 -190 38 -35 52 -32 155 5 197 50 56 131 72 189 37z m460 -5 c28 -24 28 -26 31 -150 l4 -126 -36 0 -36 0 0 98 c0 105 -13 142 -51 142 -61 0 -89 -50 -89 -160 l0 -80 -35 0 -35 0 0 145 0 145 29 0 c21 0 32 -6 36 -19 6 -19 7 -19 42 5 48 32 102 32 140 0z m338 4 c28 -17 34 -18 39 -5 3 9 18 15 36 15 l30 0 0 -145 0 -145 -35 0 c-25 0 -35 4 -35 15 0 13 -6 12 -40 -5 -48 -25 -94 -25 -139 -2 -48 24 -70 59 -77 117 -14 127 118 219 221 155z"
              />
            </g>
          </svg>
          <span style={{ fontSize: 28, fontWeight: 600 }}>Mensana</span>
        </div>

        {/* Tagline center-left */}
        <div style={{
          display: 'flex', flexDirection: 'column',
          marginTop: 'auto', marginBottom: 'auto',
          maxWidth: '900px',
        }}>
          <div style={{
            fontFamily: 'Crimson Text',
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 88,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}>
            Infraestrutura clínica<br/>entre sessões.
          </div>
          <div style={{
            marginTop: 32,
            fontSize: 26,
            color: 'rgba(255,255,255,0.7)',
            fontWeight: 400,
          }}>
            Co-construído com psicólogos licenciados · Portugal
          </div>
        </div>

        {/* Pill bottom-right */}
        <div style={{
          position: 'absolute',
          bottom: 80, right: 80,
          padding: '12px 24px',
          background: 'rgba(125, 211, 223, 0.15)',
          border: '1px solid rgba(125, 211, 223, 0.4)',
          borderRadius: 999,
          fontSize: 20,
          color: '#7DD3DF',
          fontWeight: 500,
          display: 'flex',
        }}>
          mensana.pt
        </div>
      </div>
    ),
    { 
      ...size,
      fonts: [
        {
          name: 'Inter',
          data: interRegular,
          weight: 400,
          style: 'normal',
        },
        {
          name: 'Inter',
          data: interSemiBold,
          weight: 600,
          style: 'normal',
        },
        {
          name: 'Crimson Text',
          data: crimsonItalic,
          weight: 400,
          style: 'italic',
        }
      ]
    }
  );
}
