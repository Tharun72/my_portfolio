const icons = {
  code: (
    <path
      d="M10 13l-2 2-2-2m12-6l2-2 2 2M7 9l-3 3 3 3m10-6l3 3-3 3M12 7l-2 10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  spark: (
    <path
      d="M12 2l1.2 3.6L17 7l-3.8 1.4L12 12l-1.2-3.6L7 7l3.8-1.4L12 2Z"
      strokeLinejoin="round"
    />
  ),
  graph: (
    <path
      d="M4 19V5m0 14h16M8 15v-4m4 4V7m4 8v-6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  trophy: (
    <path
      d="M8 6h8v3a4 4 0 01-8 0V6Z"
      strokeLinejoin="round"
    />
  ),
  mail: (
    <path
      d="M4 6h16v12H4V6Zm0 2 8 5 8-5"
      strokeLinejoin="round"
    />
  ),
  link: (
    <path
      d="M10 14a5 5 0 010-7l1-1a5 5 0 017 7l-1 1M14 10a5 5 0 010 7l-1 1a5 5 0 01-7-7l1-1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
}

export default function Icon({ name, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      {icons[name] ?? icons.spark}
    </svg>
  )
}

