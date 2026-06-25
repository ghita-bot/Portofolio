/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['via.placeholder.com'],
    dangerouslyAllowSVG: true,
  },
  // experimental: { // Bisa dihapus seluruhnya karena tidak ada opsi experimental lain
  // },
}

module.exports = nextConfig