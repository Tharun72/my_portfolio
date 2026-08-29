export const PROJECTS_FOCUS_EVENT = 'portfolio:focus-projects'

export function focusProjects({ filter } = {}) {
  window.dispatchEvent(
    new CustomEvent(PROJECTS_FOCUS_EVENT, {
      detail: { filter: filter ?? 'All', ts: Date.now() },
    }),
  )

  const el = document.getElementById('projects')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

