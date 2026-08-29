const icons = {
  React: (
    <path
      d="M12 11.2c-1.6 0-2.8.8-2.8 1.8S10.4 14.8 12 14.8s2.8-.8 2.8-1.8S13.6 11.2 12 11.2Zm0-6.7c3.7 0 6.7 3 6.7 6.7S15.7 17.9 12 17.9 5.3 15 5.3 11.2 8.3 4.5 12 4.5Z"
      strokeLinejoin="round"
    />
  ),
  'Node.js': (
    <path
      d="M12 3l7 4v10l-7 4-7-4V7l7-4Zm0 0v18"
      strokeLinejoin="round"
    />
  ),
  Express: (
    <path
      d="M5 8h14M7 12h10M9 16h6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  Tailwind: (
    <path
      d="M7 12c1.2-3 3-4.5 5.5-4.5 3.8 0 4.7 3 6.5 3 1.2 0 2.1-.7 3-2.1-1.2 3-3 4.5-5.5 4.5-3.8 0-4.7-3-6.5-3-1.2 0-2.1.7-3 2.1Zm0 6c1.2-3 3-4.5 5.5-4.5 3.8 0 4.7 3 6.5 3 1.2 0 2.1-.7 3-2.1-1.2 3-3 4.5-5.5 4.5-3.8 0-4.7-3-6.5-3-1.2 0-2.1.7-3 2.1Z"
      strokeLinejoin="round"
    />
  ),
  Docker: (
    <path
      d="M6 13h12m-9-3h2m-5 0h2m4 0h2m-5-3h2m4 3h2m3 1.5c0 3.6-2.6 6.5-6 6.5H10c-3.3 0-6-2.9-6-6.5V12h18v2.5Z"
      strokeLinejoin="round"
    />
  ),
  Python: (
    <path
      d="M12 3c3 0 3 2 3 2v3H9V6s0-3 3-3Zm0 18c-3 0-3-2-3-2v-3h6v2s0 3-3 3ZM9 8h6a3 3 0 013 3v2a3 3 0 01-3 3H9a3 3 0 01-3-3v-2a3 3 0 013-3Z"
      strokeLinejoin="round"
    />
  ),
  'AI/ML': (
    <path
      d="M12 6v12M6 12h12M8 8l8 8M16 8l-8 8"
      strokeLinecap="round"
    />
  ),
  ML: (
    <path
      d="M7 17V7l5 6 5-6v10"
      strokeLinejoin="round"
    />
  ),
  Data: (
    <path
      d="M6 7c0-1.7 2.7-3 6-3s6 1.3 6 3-2.7 3-6 3-6-1.3-6-3Zm0 5c0 1.7 2.7 3 6 3s6-1.3 6-3M6 17c0 1.7 2.7 3 6 3s6-1.3 6-3V7"
      strokeLinejoin="round"
    />
  ),
  'Charts (custom)': (
    <path
      d="M6 19V5m0 14h14M9 16v-3m4 3V9m4 7v-5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
}

export default function TechIcon({ name, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
      aria-hidden="true"
    >
      {icons[name] ?? (
        <path
          d="M6 12h12M12 6v12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  )
}

