import { MetadataRoute } from 'next';

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Purvanshu Kamdar | UI Architect',
    short_name: 'Purvanshu Folio',
    description: 'Portfolio of Purvanshu Kamdar, Enterprise UI Architect & Frontend Lead',
    start_url: '/Purvanshu/',
    display: 'standalone',
    background_color: '#06060f',
    theme_color: '#06060f',
    icons: [
      {
        src: '/Purvanshu/icon-192.svg',
        sizes: '192x192',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
      {
        src: '/Purvanshu/icon-512.svg',
        sizes: '512x512',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
    ],
  };
}
