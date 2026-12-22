const paths = {
  arrow: (<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>),
  building: (<><path d="M3 21h18" /><path d="M6 21V5l6-3 6 3v16" /><path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01M9 17h6" /></>),
  chart: (<><path d="M4 19V9M10 19V5M16 19v-7M22 19H2" /></>),
  check: <path d="m5 12 4 4L19 6" />,
  cloud: <path d="M17.5 19H6a4 4 0 0 1-.6-7.95A6 6 0 0 1 17 9.2a5 5 0 0 1 .5 9.8Z" />,
  document: (<><path d="M6 2h8l4 4v16H6z" /><path d="M14 2v5h5M9 13h6M9 17h6" /></>),
  layers: (<><path d="m12 2 9 5-9 5-9-5z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>),
  mobile: (<><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M10 18h4" /></>),
  network: (<><circle cx="12" cy="5" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" /><path d="m11 7-5 9M13 7l5 9M7 18h10" /></>),
  security: (<><path d="M12 2 4 5v6c0 5.5 3.4 9 8 11 4.6-2 8-5.5 8-11V5z" /><path d="m9 12 2 2 4-4" /></>),
  users: (<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>),
  workflow: (<><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /><path d="M9 6h4a4 4 0 0 1 4 4v5M15 18h-4a4 4 0 0 1-4-4V9" /></>),
};

export default function EgovIcon({ name, size = 24, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
        {paths[name]}
      </g>
    </svg>
  );
}
