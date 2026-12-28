/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Para abrir `npm run dev` desde el teléfono, en la misma red.
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*'],
}

module.exports = nextConfig
