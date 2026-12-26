interface AppTileProps {
  appName: string;
  description: string;
  logoSrc?: string;
  isCandidate?: boolean;
  onClick?: () => void;
}

function getMonogram(appName: string): string {
  return appName
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();
}

export default function AppTile({ appName, description, logoSrc, isCandidate = false, onClick }: AppTileProps) {
  return (
    <div
      className="group flex flex-col text-left"
      style={{ cursor: onClick ? 'pointer' : 'default' }}
      onClick={onClick}
    >
      {logoSrc ? (
        <div
          className="relative aspect-square w-full flex items-center justify-center overflow-hidden p-6 transition-transform duration-300 group-hover:scale-[1.03]"
          style={{
            backgroundColor: '#FFFFFF',
            border: '2px solid rgba(255, 255, 255, 0.6)',
          }}
        >
          <img
            src={logoSrc}
            alt={`${appName} logo`}
            className="w-full h-full object-contain"
          />
        </div>
      ) : (
        <div
          className="relative aspect-square w-full flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-[1.03]"
          style={{
            border: isCandidate ? '2px solid rgba(255, 255, 255, 0.2)' : '2px solid #FFFFFF',
            backgroundColor: '#000000',
          }}
        >
          <span
            style={{
              fontFamily: 'League Spartan, sans-serif',
              fontSize: '2.75rem',
              fontWeight: '800',
              letterSpacing: '0.05em',
              color: '#FFFFFF',
              opacity: isCandidate ? 0.3 : 1,
            }}
          >
            {getMonogram(appName)}
          </span>

          {!isCandidate && (
            <div
              className="absolute bottom-0 left-0 right-0"
              style={{ height: '6px', backgroundColor: '#F5E6D3' }}
            />
          )}
        </div>
      )}

      <div className="mt-5">
        <h3
          className="uppercase"
          style={{
            fontFamily: 'League Spartan, sans-serif',
            fontSize: '1rem',
            letterSpacing: '0.05em',
            fontWeight: '700',
            color: '#FFFFFF',
            opacity: isCandidate ? 0.55 : 1,
          }}
        >
          {appName}
        </h3>
        <p
          style={{
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: '0.75rem',
            lineHeight: '1.5',
            color: '#FFFFFF',
            opacity: isCandidate ? 0.4 : 0.7,
            marginTop: '4px',
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
