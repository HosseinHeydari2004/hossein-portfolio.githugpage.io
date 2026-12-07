import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import remarkFrontmatter from 'remark-frontmatter'
import { pageMetadata, pagesSite } from './src/data/site.ts'

function staticPages(): Plugin {
  let outputDirectory: string

  return {
    name: 'portfolio-static-pages',
    apply: 'build',
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir)
    },
    async writeBundle() {
      const template = await readFile(resolve(outputDirectory, 'index.html'), 'utf8')
      const fallback = template
        .replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>')
        .replace(/\s*<link rel="canonical" [^>]+>/, '')
      await writeFile(resolve(outputDirectory, '404.html'), fallback)

      for (const page of pageMetadata) {
        const url = page.path === '/' ? `${pagesSite}/` : `${pagesSite}${page.path}/`
        const title = escapeHtml(page.title)
        const description = escapeHtml(page.description)
        const html = template
          .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
          .replace(/(name="description" content=")[^"]*/, (_, prefix) => prefix + description)
          .replace(/(property="og:title" content=")[^"]*/, (_, prefix) => prefix + title)
          .replace(/(property="og:description" content=")[^"]*/, (_, prefix) => prefix + description)
          .replace(/(property="og:url" content="|rel="canonical" href=")[^"]*/g, (_, prefix) => prefix + url)
        const file = resolve(outputDirectory, `.${page.path}/index.html`)
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, html)
      }
    },
  }
}

function escapeHtml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export default defineConfig({
  base: '/hossein-portfolio.githugpage.io/',
  build: { manifest: true },
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [remarkFrontmatter, remarkMath],
        rehypePlugins: [rehypeKatex],
        providerImportSource: '@mdx-js/react',
      }),
    },
    react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ }),
    staticPages(),
  ],
})
