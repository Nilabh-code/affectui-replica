import { Component, useEffect } from 'react'
import { useRoute } from './lib/router.js'
import { getTheme } from './lib/prefs.js'
import Shell from './components/Shell.jsx'
import HomePage from './pages/HomePage.jsx'
import LibraryPage from './pages/LibraryPage.jsx'
import ItemPage from './pages/ItemPage.jsx'
import PricingPage from './pages/PricingPage.jsx'
import NewPage from './pages/NewPage.jsx'
import DocsPage from './pages/DocsPage.jsx'
import SearchPage from './pages/SearchPage.jsx'

const SECTION_ROUTES = ['components', 'screens', 'blocks', 'illustrations', 'motion']

class ErrorBoundary extends Component {
  state = { err: null }
  static getDerivedStateFromError(err) {
    return { err }
  }
  render() {
    if (this.state.err)
      return (
        <div className="page">
          <h1>Something broke</h1>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: 13 }}>{String(this.state.err)}</pre>
        </div>
      )
    return this.props.children
  }
}

export default function App() {
  const route = useRoute()
  useEffect(() => {
    document.documentElement.dataset.theme = getTheme() === 'dark' ? 'dark' : ''
  }, [route])

  const [head, second] = route.segments
  let page
  if (!head) page = <HomePage />
  else if (head === 'item' && second) page = <ItemPage slug={second} />
  else if (head === 'pricing') page = <PricingPage />
  else if (head === 'new') page = <NewPage />
  else if (head === 'docs') page = <DocsPage doc={second} />
  else if (head === 'search') page = <SearchPage q={route.query.get('q') || ''} />
  else if (head === 'category') page = <LibraryPage category={second} />
  else if (SECTION_ROUTES.includes(head)) page = <LibraryPage section={head} />
  else page = <HomePage />

  return (
    <ErrorBoundary>
      <Shell route={route}>{page}</Shell>
    </ErrorBoundary>
  )
}