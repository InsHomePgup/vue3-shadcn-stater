export interface DemoPost {
  id: number
  title: string
  body: string
}

const DEMO_POSTS: DemoPost[] = [
  { id: 1, title: 'Composition API', body: 'Vue 3\'s <script setup> keeps components terse and fully typed.' },
  { id: 2, title: 'UnoCSS', body: 'On-demand atomic CSS with a Tailwind-compatible preset.' },
  { id: 3, title: 'shadcn-vue', body: 'Copy-in components built on Reka UI, themed via CSS variables.' },
  { id: 4, title: 'TanStack Query', body: 'Caching, refetching and loading states for async data.' },
]

export async function fetchDemoPosts(): Promise<DemoPost[]> {
  await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 500))
  return DEMO_POSTS
}
