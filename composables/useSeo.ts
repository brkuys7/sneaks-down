export function useSeo(title: string, description: string, image?: string) {
  useSeoMeta({
    title: `${title} | SNEAKS DOWN`,
    description,
    ogTitle: `${title} | SNEAKS DOWN`,
    ogDescription: description,
    ogImage: image || '/images/sneaker-white.png',
    twitterCard: 'summary_large_image',
  });
}