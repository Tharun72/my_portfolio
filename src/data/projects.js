import previewAurora from '../assets/projects/preview-aurora.svg'
import previewDashboard from '../assets/projects/preview-dashboard.svg'
import previewSaaS from '../assets/projects/preview-saas.svg'
import previewML from '../assets/projects/preview-ml.svg'

export const featuredProject = {
  title: 'DecaLens',
  subtitle: 'An AI-assisted experience to extract insight faster and act with clarity',
  preview: previewAurora,
  problem:
    'Information is often scattered across pages, images, and documents — users waste time searching instead of deciding.',
  solution:
    'DecaLens provides a clean, guided workflow to capture inputs, surface key signals, and present outcomes in a product-like UI with fast iteration loops.',
  impact:
    'Reduced “time-to-insight” with clearer next steps — built to demonstrate premium UX, strong engineering boundaries, and real-world usefulness.',
  tech: ['React', 'Node.js', 'Express', 'AI/ML'],
  github: 'https://github.com/TharunRaajDA',
  live: '#contact',
  category: 'AI',
}

export const projects = [
  {
    title: 'LeetCode Progress Dashboard',
    description:
      'Real-world problem: consistency is hard to maintain without visibility. This dashboard tracks streaks, topic coverage, weak areas, and weekly targets in a clean, motivating UI.',
    tech: ['React', 'Tailwind', 'Charts (custom)'],
    preview: previewDashboard,
    github: 'https://github.com/TharunRaajDA',
    live: '#contact',
    category: 'Web',
  },
  {
    title: 'Full Stack Task & Notes SaaS',
    description:
      'Real-world problem: personal productivity tools get cluttered. A minimal SaaS-style task + notes experience with scalable architecture and polished interaction patterns.',
    tech: ['React', 'Node.js', 'Express', 'Docker'],
    preview: previewSaaS,
    github: 'https://github.com/TharunRaajDA',
    live: '#contact',
    category: 'Web',
  },
  {
    title: 'Smart Inventory Predictor',
    description:
      'Real-world problem: stockouts and overstock waste money. A forecasting prototype that predicts demand and suggests restocking actions designed for decision clarity.',
    tech: ['Python', 'ML', 'Data'],
    preview: previewML,
    github: 'https://github.com/TharunRaajDA',
    live: '#contact',
    category: 'AI',
  },
]

