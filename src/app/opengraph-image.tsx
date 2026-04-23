import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Mensana';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#10151C', // Navy background
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '40px',
          }}
        >
          {/* A simple geometric logo placeholder for Mensana */}
          <div
            style={{
              width: '64px',
              height: '64px',
              backgroundColor: '#1E6F70', // Teal
              borderRadius: '16px',
              marginRight: '24px',
              transform: 'rotate(45deg)',
            }}
          />
          <h1
            style={{
              fontSize: '84px',
              fontWeight: 700,
              color: 'white',
              fontFamily: 'serif',
              margin: 0,
            }}
          >
            Mensana
          </h1>
        </div>
        
        <p
          style={{
            fontSize: '36px',
            color: '#1E6F70', // Teal
            fontFamily: 'sans-serif',
            fontWeight: 500,
            textAlign: 'center',
            margin: 0,
            maxWidth: '800px',
          }}
        >
          A cada sessão, dez minutos perdidos a recuperar contexto.
        </p>
        
        <div
          style={{
            position: 'absolute',
            bottom: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <p
            style={{
              fontSize: '24px',
              color: '#F4F1ED', // Cream
              opacity: 0.6,
              fontFamily: 'sans-serif',
            }}
          >
            mensana.pt
          </p>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
