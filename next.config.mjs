// English is served at the root; pages live under app/[lang].
const ENGLISH_PATHS = ["/", "/projects", "/projects/:projectId", "/articles", "/articles/:slug"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return ENGLISH_PATHS.map(path => ({
      source: path === "/" ? "/en" : `/en${path}`,
      destination: path,
      permanent: false,
    }));
  },
  async rewrites() {
    // Applied before dynamic routes, so "/projects" is not read as a language.
    return ENGLISH_PATHS.map(path => ({
      source: path,
      destination: path === "/" ? "/en" : `/en${path}`,
    }));
  },
};

export default nextConfig;
