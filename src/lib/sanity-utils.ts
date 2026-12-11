import { client, cafesQuery, cafeQuery, siteConfigQuery, locationsQuery, urlFor } from './sanity'
import type { SanityCafe, SanitySiteConfig, SanityLocation, BlogPost } from '../types/sanity'

// Transform Sanity cafe to match Astro's blog format
function transformCafeToBlogPost(cafe: SanityCafe): BlogPost {
  return {
    id: cafe._id,
    title: cafe.title,
    slug: cafe.slug.current,
    description: cafe.description || `A review of ${cafe.title}`,
    seoTitle: cafe.seoTitle,
    seoDescription: cafe.seoDescription,
    pubDate: new Date(cafe._updatedAt || cafe._createdAt),
    updatedDate: cafe._updatedAt ? new Date(cafe._updatedAt) : undefined,
    heroImage: cafe.featuredImage && cafe.featuredImage.asset ? urlFor(cafe.featuredImage).width(1200).height(630).auto('format').url() : undefined,
    content: cafe.reviewBody || [],
    rating: cafe.coffeeCraftsmanshipRating, // Using coffee craftsmanship as main rating
    location: cafe.location ? {
      cityName: cafe.location.cityName,
      slug: cafe.location.slug.current
    } : undefined,
    // Rating fields
    veganOptions: cafe.veganRating,
    veganComment: cafe.veganComment,
    glutenFree: cafe.glutenFreeRating,
    glutenFreeComment: cafe.glutenFreeComment,
    workability: cafe.workabilityRating,
    workabilityComment: cafe.workabilityComment,
    coffeeCraftsmanship: cafe.coffeeCraftsmanshipRating,
    coffeeCraftsmanshipComment: cafe.coffeeCraftsmanshipComment,
    healthFocus: cafe.healthFocusRating,
    healthFocusComment: cafe.healthFocusComment,
    croissant: cafe.croissantRating,
    croissantComment: cafe.croissantComment,
    cakesAndPastries: cafe.cakesAndPastriesRating,
    cakesAndPastriesComment: cafe.cakesAndPastriesComment,
    drinks: cafe.drinksRating,
    drinksComment: cafe.drinksComment,
    // Multi-select tags
    food: cafe.food,
    drinksTags: cafe.drinks,
    facilities: cafe.facilities,
    // Atmosphere
    atmosphere: cafe.atmosphere,
    toilets: cafe.toilets,
    // Style keywords extracted from review body
    styleKeywords: extractStyleKeywords(cafe.reviewBody),
    // Working facilities
    workingFacilities: cafe.workingFacilities,
    // Menu
    menuNotes: cafe.menuNotes,
    itemsTried: cafe.itemsTried,
    // Contact
    address: cafe.address,
    // Schema field is `phoneNumber` (see schema.ts) but legacy code reads `cafe.phone`.
    // Accept either to avoid breaking existing data.
    phone: cafe.phone || cafe.phoneNumber,
    email: cafe.email,
    website: cafe.website,
    instagram: cafe.instagram,
    facebook: cafe.facebook,
    openingHours: cafe.openingHours,
    geo: cafe.geoLocation,
    images: cafe.gallery?.filter(img => img && img.asset).map(img => urlFor(img).width(800).height(600).auto('format').url()) || [],
    specialty: cafe.specialty,
    visits: cafe.visits
  }
}

// Fetch all cafes as blog posts
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    const cafes: SanityCafe[] = await client.fetch(cafesQuery)
    return cafes.map(transformCafeToBlogPost)
  } catch (error) {
    console.error('Error fetching cafes from Sanity:', error)
    return []
  }
}

// Fetch a single cafe by slug as blog post
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const cafe: SanityCafe = await client.fetch(cafeQuery, { slug })
    return cafe ? transformCafeToBlogPost(cafe) : null
  } catch (error) {
    console.error(`Error fetching cafe with slug "${slug}" from Sanity:`, error)
    return null
  }
}

// Extract style-related keywords from portable text review body
export function extractStyleKeywords(blocks: any[] | undefined): string[] {
  if (!blocks) return [];
  const text = blocks
    .filter((b: any) => b._type === 'block')
    .flatMap((b: any) => (b.children || []).filter((c: any) => c._type === 'span'))
    .map((c: any) => c.text)
    .join(' ')
    .toLowerCase();
  
  const keywords = [
    'airy', 'artistic', 'bohemian', 'bright', 'casual', 'charming',
    'clean', 'cluttered', 'contemporary', 'cosy', 'cozy', 'cramped',
    'dark', 'dim', 'eclectic', 'elegant', 'exposed brick', 'formal',
    'grand', 'green', 'homely', 'industrial', 'intimate', 'laid-back',
    'lively', 'minimal', 'minimalist', 'modern', 'natural', 'ornate',
    'plant-filled', 'plush', 'quirky', 'relaxed', 'retro', 'rustic',
    'scandinavian', 'simple', 'sleek', 'sophisticated', 'spacious',
    'traditional', 'vintage', 'warm', 'wooden'
  ];
  
  return keywords.filter(kw => text.includes(kw));
}

// Get all cafe slugs (useful for static path generation)
export async function getAllBlogSlugs(): Promise<string[]> {
  try {
    const posts = await getAllBlogPosts()
    return posts.map(post => post.slug)
  } catch (error) {
    console.error('Error fetching cafe slugs from Sanity:', error)
    return []
  }
}

// Get site configuration from Sanity
export async function getSiteConfig(): Promise<SanitySiteConfig | null> {
  try {
    const siteConfig: SanitySiteConfig = await client.fetch(siteConfigQuery)
    return siteConfig
  } catch (error) {
    console.error('Error fetching site config from Sanity:', error)
    return null
  }
}

// Get all locations from Sanity
export async function getAllLocations(): Promise<SanityLocation[]> {
  try {
    const locations: SanityLocation[] = await client.fetch(locationsQuery)
    return locations
  } catch (error) {
    console.error('Error fetching locations from Sanity:', error)
    return []
  }
}
