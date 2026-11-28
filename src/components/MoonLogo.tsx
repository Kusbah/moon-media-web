interface MoonLogoProps {
  size?: number
  className?: string
}

export function MoonLogo({ size = 40, className = '' }: MoonLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Moon Media Logo"
    >
      <circle cx="32" cy="32" r="32" fill="#FF6B00" />
      <path
        d="M16 46V19.5C16 18.6 17.1 18.1 17.7 18.8L32 34.5"
        stroke="#09090B"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 46V31.5L32 40.5"
        stroke="#09090B"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <path
        d="M32 34.5L46.3 18.8C46.9 18.1 48 18.6 48 19.5V46"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40.5 46V31.5"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  )
}
