export function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

/** Authentic SVG brand logos for applicable technical skills. */
export function SkillBrandIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "Java":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#5382A1"
            d="M8.85 16.5s-.94.55.67.74c1.95.22 2.95.19 5.1-.22 0 0 .57.36 1.36.67-4.84 2.08-10.95-.12-7.13-1.19Zm-.59-2.7s-1.06.78.56.95c2.08.22 3.73.24 6.57-.31 0 0 .39.4 1.01.62-5.85 1.71-12.37.14-8.14-1.26Z"
          />
          <path
            fill="#E76F00"
            d="M13.14 10.6c1.19 1.37-.31 2.6-.31 2.6s3.01-1.55 1.63-3.5c-1.29-1.82-2.29-2.72 3.09-5.83 0 0-8.44 2.11-4.41 6.73Z"
          />
          <path
            fill="#5382A1"
            d="M18.92 18.67s.7.58-.77 1.02c-2.79.85-11.63 1.1-14.08.03-.88-.38.77-.92 1.29-1.03.54-.12.85-.1.85-.1-.98-.69-6.32 1.35-2.71 1.94 9.83 1.59 17.92-.72 15.42-1.86ZM9.31 11.03s-4.49 1.07-1.59 1.45c1.22.16 3.66.13 5.93-.07 1.85-.16 3.71-.5 3.71-.5s-.65.28-1.13.6c-4.55 1.2-13.34.64-10.81-.58 2.14-1.04 3.89-.9 3.89-.9Zm8.12 4.49c4.63-2.41 2.49-4.72.99-4.41-.37.08-.53.14-.53.14s.14-.21.4-.3c2.99-1.05 5.29 3.1-1 4.75 0 0 .08-.07.14-.18Z"
          />
          <path
            fill="#E76F00"
            d="M14.78 2s2.56 2.57-2.43 6.51c-4.01 3.16-.91 4.97 0 7.03-2.34-2.11-4.06-3.97-2.91-5.7 1.7-2.55 6.41-3.79 5.34-7.84Z"
          />
          <path
            fill="#5382A1"
            d="M9.75 21.84c4.44.28 11.27-.16 11.43-2.25 0 0-.31.8-3.68 1.43-3.79.71-8.48.63-11.26.17 0 0 .57.47 3.51.65Z"
          />
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#3776AB"
            d="M11.91 2C6.89 2 7.2 4.18 7.2 4.18l.01 2.26h4.8v.68H5.3S2 6.75 2 11.93s2.88 5 2.88 5h1.72v-2.4s-.09-2.88 2.83-2.88h4.88s2.74.04 2.74-2.65V4.55S17.47 2 11.91 2Zm-2.7 1.54a.88.88 0 1 1 0 1.76.88.88 0 0 1 0-1.76Z"
          />
          <path
            fill="#FFD43B"
            d="M12.09 22c5.02 0 4.71-2.18 4.71-2.18l-.01-2.26h-4.8v-.68h6.71S22 17.25 22 12.07s-2.88-5-2.88-5H17.4v2.4s.09 2.88-2.83 2.88H9.69s-2.74-.04-2.74 2.65v4.45S6.53 22 12.09 22Zm2.7-1.54a.88.88 0 1 1 0-1.76.88.88 0 0 1 0 1.76Z"
          />
        </svg>
      );
    case "React.js":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.25">
            <ellipse cx="12" cy="12" rx="10" ry="3.8" />
            <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path fill="#1572B6" d="M3 2l1.64 18.4L12 22.5l7.36-2.1L21 2H3Z" />
          <path fill="#33A9DC" d="M12 3.5v17.4l5.95-1.7L19.35 3.5H12Z" />
          <path
            fill="#FFF"
            d="M12 10.6H7.65l-.2-2.25H12V6.1H5.15l.6 6.75H12v-2.25Zm0 5.84-.01.01-2.5-.68-.16-1.8H7.08l.28 3.54 4.63 1.29.01-.01V16.44Z"
          />
          <path
            fill="#EBEBEB"
            d="M12 10.6v2.25h2.76l-.26 2.92-2.5.68v2.35l4.6-1.28.64-7.17H12Zm0-4.5v2.25h5.27l.2-2.25H12Z"
          />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#5FA04E"
            d="M12 1.8 3.17 6.9v10.2L12 22.2l8.83-5.1V6.9L12 1.8Zm0 2.15 6.96 4.02v8.06L12 20.05l-6.96-4.02V7.97L12 3.95Z"
          />
          <path
            fill="#5FA04E"
            d="M12 6.8a5.2 5.2 0 1 0 4.5 7.8l-1.72-1a3.2 3.2 0 1 1 0-3.2l1.72-1A5.2 5.2 0 0 0 12 6.8Z"
          />
        </svg>
      );
    case "Express.js":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect width="24" height="24" rx="5" fill="#171717" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            ex
          </text>
        </svg>
      );
    case "FastAPI":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="10.5" fill="#009688" />
          <path fill="#FFFFFF" d="M12.6 5.2 7.4 13h4.1l-.7 5.8L16.6 11h-4.1l.1-5.8Z" />
        </svg>
      );
    case "JWT":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#D63AFF"
            d="M13.2 7.6V2h-2.4v5.6l1.2 1.6 1.2-1.6Zm0 8.8L12 14.8l-1.2 1.6V22h2.4v-5.6Z"
          />
          <path
            fill="#00B9F1"
            d="m16.2 9.8 4.8-2.8-1.2-2.1-4.8 2.8-.6 1.9 1.8.2Zm-8.4 4.4-4.8 2.8 1.2 2.1 4.8-2.8.6-1.9-1.8-.2Z"
          />
          <path
            fill="#FB015B"
            d="m16.2 14.2-1.8.2.6 1.9 4.8 2.8 1.2-2.1-4.8-2.8Zm-8.4-4.4 1.8-.2-.6-1.9-4.8-2.8-1.2 2.1 4.8 2.8Z"
          />
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#00758F"
            d="M20.8 16.9c-1.5-.1-2.6.1-3.6.5-.3.1-.7.2-.9-.1-.2-.3-.1-.6.1-.8.7-.6 1.5-1.1 2.4-1.5-.8-1.1-1.7-2.2-2.8-3.1-1.2-1-2.7-1.6-4.2-2-1-.3-2.1-.6-3-1.2-.6-.4-1.1-1-1.4-1.7-.2-.6-.3-1.2-.3-1.8-.5.4-.9.9-1.2 1.5-.5 1-.7 2.2-.5 3.3.2 1.2.9 2.3 1.8 3.2.5.5 1.1.9 1.7 1.3-.8-.1-1.6-.4-2.3-.9-.5-.4-1-.9-1.4-1.4-.1.7.1 1.5.4 2.1.6 1.2 1.7 2.2 3 2.7 1.1.4 2.3.5 3.5.3.7-.1 1.4-.3 2.1-.2.8.1 1.5.5 2.1 1.1.4.4.7.9 1.1 1.3-.2-.7-.5-1.3-.9-1.9 1.2-.2 2.4-.2 3.5.2.6.2 1.1.6 1.6 1-.3-.7-.8-1.3-1.5-1.7-.7-.4-1.4-.7-2.3-.7Z"
          />
          <circle cx="8.6" cy="7.5" r=".9" fill="#F29111" />
        </svg>
      );
    case "Supabase":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#3ECF8E"
            d="M13.5 21.1c-.5.7-1.6.3-1.6-.5v-7.5h8.2c1.1 0 1.7 1.2 1 2.1l-7.6 5.9Z"
          />
          <path
            fill="#249361"
            d="M10.5 2.9c.5-.7 1.6-.3 1.6.5v7.5H3.9c-1.1 0-1.7-1.2-1-2.1l7.6-5.9Z"
          />
        </svg>
      );
    case "GitHub":
      return <GitHubIcon className={className} />;
    case "Postman":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="10.5" fill="#FF6C37" />
          <path
            fill="#FFFFFF"
            d="m15.8 7.6-5.7 5.7 1.4 1.4 5.7-5.7-1.4-1.4Zm-6.8 6.8-1.9 2.3 2.3-1.9-.4-.4Zm6.3-8.1c-.5-.4-1.2-.3-1.6.1l-1.5 1.5 2.8 2.8 1.5-1.5c.4-.4.5-1.1.1-1.6l-1.3-1.3Z"
          />
        </svg>
      );
    case "Docker":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#2496ED"
            d="M13.2 8.2h2.2v2.1h-2.2V8.2Zm-2.6 0h2.2v2.1h-2.2V8.2Zm-2.6 0h2.2v2.1H8V8.2Zm-2.6 2.5h2.2v2.1H5.4v-2.1Zm2.6 0h2.2v2.1H8v-2.1Zm2.6 0h2.2v2.1h-2.2v-2.1Zm2.6 0h2.2v2.1h-2.2v-2.1Zm-2.6-5h2.2v2.1h-2.2V5.7Zm10.7 6.8c-.5-.3-1.6-.4-2.5-.2-.2-1.1-.9-2-1.9-2.6l-.4-.3-.3.4c-.6.8-.8 1.9-.5 2.8.2.4.4.8.8 1.1-.5.3-1.2.4-2 .4H2.4l-.1.6c-.2 1.8.3 3.6 1.5 5 1.2 1.3 3 2 5.2 2 4.8 0 8.5-2.2 10.2-6.2.7 0 2.1 0 2.8-1.4.1-.1.2-.4.3-.6l-.4-.3Z"
          />
        </svg>
      );
    case "VS Code":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#007ACC"
            d="M17.6 2.2 9.4 9.7 4.7 6.1 3 7v10l1.7.9 4.7-3.6 8.2 7.5 3.4-1.6V3.8l-3.4-1.6Zm-.4 5.2v9.2L11.7 12l5.5-4.6Z"
          />
        </svg>
      );
    case "IntelliJ IDEA":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id="ij-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FE315D" />
              <stop offset="55%" stopColor="#CB236A" />
              <stop offset="100%" stopColor="#087CFA" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="url(#ij-grad)" />
          <rect x="5" y="5" width="14" height="14" rx="1.5" fill="#141414" />
          <rect x="6.5" y="16" width="5.5" height="1.4" fill="#FFFFFF" />
          <path
            fill="#FFFFFF"
            d="M7 7.5h1.5v5.8H7V7.5Zm3.8 4.4c.3.4.7.6 1.2.6.6 0 1-.4 1-1.2V7.5h1.5v3.9c0 1.6-.9 2.5-2.4 2.5-.9 0-1.6-.3-2.1-.9l.8-1.1Z"
          />
        </svg>
      );
    case "GitHub Copilot":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="currentColor"
            d="M12 3.5c-4.7 0-7.5 2.7-8.2 6.8-.9.4-1.8 1.5-1.8 3.2 0 1.8.8 3.1 2 3.5.9 2.1 3.7 3.5 8 3.5s7.1-1.4 8-3.5c1.2-.4 2-1.7 2-3.5 0-1.7-.9-2.8-1.8-3.2C19.5 6.2 16.7 3.5 12 3.5Zm-3.2 7.2c1.2 0 2.1 1 2.1 2.3s-.9 2.3-2.1 2.3-2.1-1-2.1-2.3.9-2.3 2.1-2.3Zm6.4 0c1.2 0 2.1 1 2.1 2.3s-.9 2.3-2.1 2.3-2.1-1-2.1-2.3.9-2.3 2.1-2.3Z"
          />
        </svg>
      );
    case "Cursor":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path fill="#171717" d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2Z" />
          <path fill="#FFFFFF" d="M12 5.2 6.4 8.4v7.2L12 18.8l5.6-3.2V8.4L12 5.2Zm0 2.2 3.7 2.1-3.7 2.1-3.7-2.1L12 7.4Z" />
        </svg>
      );
    default:
      return null;
  }
}
