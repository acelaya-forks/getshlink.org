export const openGraph = (title: string, description: string, siteName: string) => ({
  title,
  description,
  type: 'website',
  url: 'https://getshlink.org',
  site_name: siteName,
  images: [
    {
      url: 'https://getshlink.org/images/shlink-hero.png',
      height: 240,
      width: 625,
    },
    {
      url: 'https://getshlink.org/images/shlink-hero-1500-500.jpg',
      height: 1500,
      width: 1500,
    },
  ],
});
