import logoSrc from '@/assets/logo.svg';

interface LogoProps {
  size?: number;
  className?: string;
  invert?: boolean;
}

export function Logo({ size = 36, className = '', invert = false }: LogoProps) {
  return (
    <img
      src={logoSrc}
      alt="Subham Saha Logo"
      width={size}
      height={size}
      className={className}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        borderRadius: '8px',
        filter: invert ? 'invert(1)' : 'none',
        transition: 'transform 0.25s ease, filter 0.25s ease',
      }}
    />
  );
}
