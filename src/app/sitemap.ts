import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mensana.pt';

  const routes = [
    '',
    '/para-psicologos',
    '/design-partners',
    '/manifesto',
    '/seguranca',
    '/legal/privacidade',
    '/legal/termos',
    '/legal/cookies',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
