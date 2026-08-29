import useInView from '../hooks/useInView.js'

export default function Reveal({ className = '', children, delayMs = 0 }) {
  const { ref, inView } = useInView()

  return (
    <div
      ref={ref}
      className={`${inView ? 'animate-fade-up' : 'opacity-0 translate-y-2'} ${className}`}
      style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  )
}

