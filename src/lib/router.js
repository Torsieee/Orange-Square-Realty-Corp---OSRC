import { useEffect, useState } from 'react'

const read = () => window.location.hash.replace(/^#\/?/, '').split('?')[0] || 'home'

// Tiny hash router, so every page works on GitHub Pages without server settings.
export function useRoute() {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const onChange = () => { setRoute(read()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
