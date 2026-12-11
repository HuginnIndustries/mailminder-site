// Static export for GitHub Pages. The site is served from
// https://huginnindustries.github.io/mailminder-site/, so every asset path
// needs the repository name as its base path.
const basePath = process.env.PAGES_BASE_PATH ?? '/mailminder-site'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
}

export default nextConfig
