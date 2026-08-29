export default function Button({
  as: As = 'a',
  href,
  onClick,
  target,
  rel,
  variant = 'primary',
  className = '',
  children,
}) {
  const base =
    'group relative inline-flex items-center justify-center overflow-hidden rounded-xl px-4 py-2.5 text-sm font-semibold transition-[transform,filter,box-shadow,background-color,border-color] duration-300 ease-out hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 active:translate-y-0'

  const styles = {
    primary:
      'bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 text-white shadow-[0_14px_55px_-26px_rgba(168,85,247,0.85)] hover:brightness-110 hover:shadow-[0_18px_80px_-35px_rgba(34,211,238,0.5)] active:brightness-95',
    secondary:
      'card-surface text-zinc-100 hover:bg-white/[0.07] active:bg-white/[0.09]',
    ghost:
      'text-zinc-200 hover:bg-white/[0.06] active:bg-white/[0.08]',
  }

  return (
    <As
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      className={`${base} ${styles[variant] ?? styles.primary} ${className}`}
    >
      <span className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition duration-500 group-hover:translate-x-[260%] group-hover:opacity-100" />
      <span className="relative">{children}</span>
    </As>
  )
}

