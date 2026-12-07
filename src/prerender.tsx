import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import Article from './pages/Article'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'
import Writing from './pages/Writing'

const views = { Article, ProjectDetail, Projects, Writing }

export function renderPage(path: string) {
  const basename = import.meta.env.BASE_URL
  const location = path === '/' ? basename : `${basename}${path.slice(1)}/`
  return renderToString(<StaticRouter basename={basename} location={location}><App views={views} /></StaticRouter>)
}
