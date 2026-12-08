// Icon set for the affectUI replica. Logo + save + search paths are the
// site's own SVG data; the rest are close approximations.

function S({ children, size = 14, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      color="currentColor"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  )
}

export function LogoMark({ size = 15 }) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 107 107"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M106.447 67.3367C106.447 69.7104 104.523 71.6348 102.149 71.6348H75.928C73.5542 71.6348 71.6299 73.5591 71.6299 75.9329V102.16C71.6299 104.534 69.7056 106.458 67.3318 106.458H35.8198C35.8185 106.458 35.8174 106.459 35.8174 106.46C35.8174 106.462 35.8163 106.463 35.8149 106.463H4.29811C1.92433 106.463 0 104.539 0 102.165V39.1262C0 36.7525 1.92433 34.8281 4.29811 34.8281H30.5193C32.8931 34.8281 34.8174 32.9038 34.8174 30.53V4.29812C34.8174 1.92433 36.7417 0 39.1155 0H102.149C104.523 0 106.447 1.92433 106.447 4.29811V67.3367ZM35.8174 66.3425C35.8174 68.7163 37.7417 70.6406 40.1155 70.6406H66.3318C68.7056 70.6406 70.6299 68.7163 70.6299 66.3425V40.1155C70.6299 37.7417 68.7056 35.8174 66.3318 35.8174H40.1155C37.7417 35.8174 35.8174 37.7417 35.8174 40.1155V66.3425Z" />
    </svg>
  )
}

export function SaveIcon({ size = 12 }) {
  return (
    <S size={size}>
      <path
        fill="currentColor"
        d="M22.25 14.5C22.25 16.1287 22.2517 17.4257 22.1152 18.4404C21.9759 19.4767 21.68 20.3298 21.0049 21.0049C20.3298 21.68 19.4767 21.9759 18.4404 22.1152C17.4257 22.2517 16.1287 22.25 14.5 22.25C12.8713 22.25 11.5743 22.2517 10.5596 22.1152C9.52332 21.9759 8.67025 21.68 7.99512 21.0049C7.31999 20.3298 7.02409 19.4767 6.88477 18.4404C6.74835 17.4257 6.75 16.1287 6.75 14.5C6.75 12.8713 6.74835 11.5743 6.88477 10.5596C7.02409 9.52332 7.31999 8.67025 7.99512 7.99512C8.67025 7.31999 9.52332 7.02409 10.5596 6.88477C11.5743 6.74835 12.8713 6.75 14.5 6.75C16.1287 6.75 17.4257 6.74835 18.4404 6.88477C19.4767 7.02409 20.3298 7.31999 21.0049 7.99512C21.68 8.67025 21.9759 9.52332 22.1152 10.5596C22.2517 11.5743 22.25 12.8713 22.25 14.5Z"
      />
      <path
        fill="currentColor"
        d="M9.5 1.75C11.1287 1.75 12.4257 1.74835 13.4404 1.88477C14.4767 2.02409 15.3298 2.31999 16.0049 2.99512C16.6176 3.60786 16.9159 4.36754 17.0703 5.27734C16.2852 5.24868 15.4214 5.25 14.5 5.25C12.9131 5.25 11.4971 5.24547 10.3594 5.39844C9.15677 5.56017 7.93469 5.93445 6.93457 6.93457C5.93445 7.93469 5.56017 9.15677 5.39844 10.3594C5.24547 11.4971 5.25 12.9131 5.25 14.5C5.25 15.4214 5.24868 16.2852 5.27734 17.0703C4.36754 16.9159 3.60786 16.6176 2.99512 16.0049C2.31999 15.3299 2.02409 14.4767 1.88477 13.4404C1.74835 12.4257 1.75 11.1287 1.75 9.5C1.75 7.87129 1.74835 6.57426 1.88477 5.55957C2.02409 4.52332 2.31999 3.67025 2.99512 2.99512C3.67025 2.31999 4.52332 2.02409 5.55957 1.88477C6.57426 1.74835 7.87129 1.75 9.5 1.75Z"
      />
    </S>
  )
}

export function SearchIcon({ size = 14 }) {
  return (
    <S size={size}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11 2C6.02944 2 2 6.02944 2 11C2 15.9706 6.02944 20 11 20C13.125 20 15.078 19.2635 16.6177 18.0319L20.2929 21.7071C20.6834 22.0976 21.3166 22.0976 21.7071 21.7071C22.0976 21.3166 22.0976 20.6834 21.7071 20.2929L18.0319 16.6177C19.2635 15.078 20 13.125 20 11C20 6.02944 15.9706 2 11 2ZM4 11C4 7.13401 7.13401 4 11 4C14.866 4 18 7.13401 18 11C18 14.866 14.866 18 11 18C7.13401 18 4 14.866 4 11Z"
      />
    </S>
  )
}

export function SunIcon({ size = 14 }) {
  return (
    <S size={size}>
      <path
        fill="currentColor"
        d="M17.5 12C17.5 15.0376 15.0376 17.5 12 17.5C8.96243 17.5 6.5 15.0376 6.5 12C6.5 8.96243 8.96243 6.5 12 6.5C15.0376 6.5 17.5 8.96243 17.5 12Z"
      />
      <path
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        d="M12 1.8v2.2M12 20v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M1.8 12h2.2M20 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"
      />
    </S>
  )
}

export function MoonIcon({ size = 14 }) {
  return (
    <S size={size}>
      <path
        fill="currentColor"
        d="M21.06 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.85 9.79Z"
      />
    </S>
  )
}

export function StarIcon({ size = 13 }) {
  return (
    <S size={size}>
      <path
        fill="currentColor"
        d="M12 2.6l2.85 6.1 6.65.72-4.95 4.48 1.38 6.55L12 17.1l-5.93 3.35 1.38-6.55L2.5 9.42l6.65-.72z"
      />
    </S>
  )
}

export function BoltIcon({ size = 11 }) {
  return (
    <S size={size}>
      <path fill="currentColor" d="M13.5 2 4.8 13.4h5.7L9.9 22l9.3-11.9h-6.1z" />
    </S>
  )
}

export function CopyIcon({ size = 14 }) {
  return (
    <S size={size}>
      <rect x="9" y="9" width="11" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </S>
  )
}

export function ChevronIcon({ size = 14 }) {
  return (
    <S size={size}>
      <path d="M6 9.5l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </S>
  )
}

export function MenuIcon({ size = 16 }) {
  return (
    <S size={size}>
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </S>
  )
}

export function CloseIcon({ size = 13 }) {
  return (
    <S size={size}>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </S>
  )
}

export function XIcon({ size = 15 }) {
  return (
    <S size={size}>
      <path
        fill="currentColor"
        d="M18.9 2H22l-6.77 7.74L23.2 22h-6.26l-4.9-6.4L6.44 22H3.32l7.25-8.28L2.8 2h6.42l4.43 5.85zM17.8 20.13h1.72L7.28 3.77H5.43z"
      />
    </S>
  )
}

export function EyeIcon({ size = 14 }) {
  return (
    <S size={size}>
      <path
        d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
    </S>
  )
}

export function CodeIcon({ size = 14 }) {
  return (
    <S size={size}>
      <path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </S>
  )
}

export function ResetIcon({ size = 14 }) {
  return (
    <S size={size}>
      <path
        d="M3.5 8A9 9 0 1 1 3 13.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M3 3.5V8h4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </S>
  )
}

export function PaletteIcon({ size = 14 }) {
  return (
    <S size={size}>
      <path
        d="M12 22C12 21.39 12.12 20.8 12.36 20.26C12.91 18.77 14.78 15.67 16.48 15.6C18.19 15.53 19.6 14.78 20.3 13.6C21 12.42 21.4 11 21.4 9.5C21.4 5.36 17.64 2 13 2C7.48 2 3 5.9 3 10.73C3 13.32 4.31 15.62 6.36 17.13C6.9 17.53 7.3 18.1 7.3 18.75V20C7.3 21.1 8.2 22 9.3 22Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="8" cy="10" r="1.2" fill="currentColor" />
      <circle cx="12" cy="7.5" r="1.2" fill="currentColor" />
      <circle cx="16" cy="10" r="1.2" fill="currentColor" />
    </S>
  )
}

export function SparklesIcon({ size = 13 }) {
  return (
    <S size={size}>
      <path
        fill="currentColor"
        d="M12 2.8l1.9 4.9 4.9 1.9-4.9 1.9L12 16.4l-1.9-4.9-4.9-1.9 4.9-1.9zM19 14.6l.95 2.45 2.45.95-2.45.95L19 21.4l-.95-2.45-2.45-.95 2.45-.95zM5.5 15.4l.72 1.86 1.86.72-1.86.72-.72 1.86-.72-1.86-1.86-.72 1.86-.72z"
      />
    </S>
  )
}

export function BookIcon({ size = 14 }) {
  return (
    <S size={size}>
      <path
        d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zm0 0v14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M4 19a2 2 0 0 1 2-2h13" stroke="currentColor" strokeWidth="1.7" />
    </S>
  )
}

export function TagIcon({ size = 14 }) {
  return (
    <S size={size}>
      <path
        d="M3.5 10.8V4.5a1 1 0 0 1 1-1h6.3a2 2 0 0 1 1.42.59l7.2 7.2a2 2 0 0 1 0 2.82l-5.31 5.31a2 2 0 0 1-2.82 0l-7.2-7.2a2 2 0 0 1-.59-1.42Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="8" cy="8" r="1.4" fill="currentColor" />
    </S>
  )
}

export function SectionIcon({ name, size = 16 }) {
  const common = { stroke: 'currentColor', strokeWidth: 1.7, fill: 'none' }
  if (name === 'Components')
    return (
      <S size={size}>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" {...common} />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" {...common} />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" {...common} />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" {...common} />
      </S>
    )
  if (name === 'Screens')
    return (
      <S size={size}>
        <rect x="2.5" y="4.5" width="19" height="13" rx="2" {...common} />
        <path d="M8.5 21h7M12 17.5V21" {...common} strokeLinecap="round" />
      </S>
    )
  if (name === 'Blocks')
    return (
      <S size={size}>
        <path d="M12 3 21 7.5v9L12 21l-9-4.5v-9z" {...common} strokeLinejoin="round" />
        <path d="M12 12 21 7.5M12 12v9M12 12 3 7.5" {...common} />
      </S>
    )
  if (name === 'Illustrations')
    return (
      <S size={size}>
        <rect x="3.5" y="4.5" width="17" height="15" rx="2" {...common} />
        <circle cx="9" cy="10" r="1.8" {...common} />
        <path d="M3.5 17.5 9 13l4 3.5 3-2.5 4.5 3.5" {...common} strokeLinejoin="round" />
      </S>
    )
  // Motion
  return (
    <S size={size}>
      <path d="M3 12h3l2.5-6 4 12 2.5-6h6" {...common} strokeLinecap="round" strokeLinejoin="round" />
    </S>
  )
}