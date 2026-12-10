export default function Icon({ name, className = 'h-5 w-5 text-[#2F5E94]' }) {
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'id-card':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="9" cy="11" r="2" />
          <path d="M6 15.5c.8-1.4 2-2 3-2s2.2.6 3 2M14.5 10h3.5M14.5 13h3.5" />
        </svg>
      );
    case 'user':
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      );
    case 'database':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13" />
          <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <polygon points="12 3 3 8 12 13 21 8 12 3" />
          <polyline points="3 12.5 12 17.5 21 12.5" />
          <polyline points="3 17 12 22 21 17" />
        </svg>
      );
    case 'bag':
      return (
        <svg {...props}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5a3 3 0 0 1 6 0v2" />
        </svg>
      );
    case 'atom':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(45 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-45 12 12)" />
        </svg>
      );
    case 'python':
      return (
        <svg {...props}>
          <path d="M12 3c-3 0-3 2-3 2v2.5h4v1H7.5S5 8.2 5 11.5s2 3.5 2 3.5h1.5v-2.2c0-1.5 1.2-2.8 2.8-2.8h3.5c1.2 0 2.2-1 2.2-2.2V5s.2-2-5-2z" />
          <path d="M12 21c3 0 3-2 3-2v-2.5h-4v-1h5.5S19 15.8 19 12.5s-2-3.5-2-3.5h-1.5v2.2c0 1.5-1.2 2.8-2.8 2.8H9.2C8 14 7 15 7 16.2V19s-.2 2 5 2z" />
        </svg>
      );
    case 'warning':
      return (
        <svg {...props}>
          <path d="M10.3 4.2 2.8 17.5A1.8 1.8 0 0 0 4.4 20h15.2a1.8 1.8 0 0 0 1.6-2.5L13.7 4.2a1.9 1.9 0 0 0-3.4 0z" />
          <line x1="12" y1="9.5" x2="12" y2="13.5" />
          <circle cx="12" cy="16.8" r="0.6" fill="currentColor" />
        </svg>
      );
    case 'powerbi':
    case 'chart':
      return (
        <svg {...props}>
          <rect x="4" y="13" width="3.5" height="7" rx="0.8" />
          <rect x="10.2" y="9" width="3.5" height="11" rx="0.8" />
          <rect x="16.5" y="4" width="3.5" height="16" rx="0.8" />
        </svg>
      );
    case 'refresh':
      return (
        <svg {...props}>
          <path d="M20 11a8 8 0 0 0-14.5-4.5L3 9" />
          <path d="M3 4.5V9h4.5" />
          <path d="M4 13a8 8 0 0 0 14.5 4.5L21 15" />
          <path d="M21 19.5V15h-4.5" />
        </svg>
      );
    case 'schema':
    case 'nodes':
      return (
        <svg {...props}>
          <rect x="9" y="3" width="6" height="4.5" rx="1" />
          <rect x="3" y="16" width="6" height="4.5" rx="1" />
          <rect x="15" y="16" width="6" height="4.5" rx="1" />
          <path d="M12 7.5V12M6 16v-4h12v4" />
        </svg>
      );
    case 'dashboard':
    case 'dashboard-red':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M3 9h18M9 9v9" />
        </svg>
      );
    case 'truck':
      return (
        <svg {...props}>
          <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7v-6z" />
          <circle cx="7.5" cy="17.5" r="1.8" />
          <circle cx="17.5" cy="17.5" r="1.8" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg {...props}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4V2.5h6V4M8.5 10h7M8.5 14h5" />
        </svg>
      );
    case 'target':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'dollar':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6.5v11M14.5 9.2c0-1-1.1-1.7-2.5-1.7s-2.5.7-2.5 1.7 1.1 1.6 2.5 2 2.5.9 2.5 2-1.1 1.8-2.5 1.8-2.5-.7-2.5-1.8" />
        </svg>
      );
    case 'route':
      return (
        <svg {...props}>
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="6" r="2.2" />
          <path d="M8.2 18H13a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h4.8" />
        </svg>
      );
    case 'person':
      return (
        <svg {...props}>
          <circle cx="12" cy="7.5" r="3.2" />
          <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
        </svg>
      );
    case 'clock-red':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      );
    case 'trophy':
      return (
        <svg {...props}>
          <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
          <path d="M7 6H4.5a1.5 1.5 0 0 0 0 3H7M17 6h2.5a1.5 1.5 0 0 1 0 3H17M12 14v4M8.5 20h7" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}
