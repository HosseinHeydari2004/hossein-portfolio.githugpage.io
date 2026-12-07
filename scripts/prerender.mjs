import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createServer } from 'vite'

const server = await createServer({
  server: { middlewareMode: true, watch: null, ws: false },
  appType: 'custom',
  mode: 'production',
})

try {
  const { renderPage } = await server.ssrLoadModule('/src/prerender.tsx')
  const { pageMetadata, pagesSite } = await server.ssrLoadModule('/src/data/site.ts')
  const outDir = server.config.build.outDir
  const articleStyles = JSON.parse(await readFile(join(outDir, '.vite/manifest.json'), 'utf8'))['src/pages/Article.tsx']?.css ?? []
  const styles = articleStyles.map((asset) => `<link rel="stylesheet" href="${server.config.base}${asset}">`).join('\n')
  const paths = [...pageMetadata, { path: '/404' }]
  for (const { path } of paths) {
    const file = path === '/404' ? join(outDir, '404.html') : join(outDir, path, 'index.html')
    const template = await readFile(file, 'utf8')
    const markup = renderPage(path)
    if (!markup.includes('<h1') || markup.includes('Loading page…')) {
      throw new Error(`Incomplete static content for ${path}`)
    }
    let html = template.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`)
    if (path === '/notes/dice-loss') html = html.replace('</head>', `${styles}\n</head>`)
    await writeFile(file, html)
  }
  const sitemap = pageMetadata.map(({ path }) => `  <url><loc>${pagesSite}${path === '/' ? '/' : `${path}/`}</loc></url>`).join('\n')
  await writeFile(join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`)
  console.log(`Rendered ${paths.length} static pages and sitemap.`)
} finally {
  await server.close()
}
