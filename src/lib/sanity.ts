import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

// Configuration for Sanity client
const projectId = import.meta.env.SANITY_PROJECT_ID || 'd63wzggl'
const dataset = import.meta.env.SANITY_DATASET || 'production'
const apiVersion = import.meta.env.SANITY_API_VERSION || '2024-09-18'
const apiToken = import.meta.env.SANITY_API_TOKEN

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token: apiToken, // Optional: only needed for authenticated requests
  useCdn: true, // Set to false if you need fresh data for every request
})

// Helper for generating image URLs
const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// GROQ queries for cafe content (adapted for blog-like usage)
export const cafesQuery = `*[_type == "cafe"] | order(_updatedAt desc) {
  _id,
  title,
  slug,
  description,
  seoTitle,
  seoDescription,
  reviewBody,
  _createdAt,
  _updatedAt,
  featuredImage,
  gallery,
  location->{
    _id,
    _type,
    cityName,
    slug,
    description
  },
  veganRating,
  glutenFreeRating,
  workabilityRating,
  coffeeCraftsmanshipRating,
  healthFocusRating,
  croissantRating,
  cakesAndPastriesRating,
  drinksRating,
  food,
  drinks,
  facilities,
  website
}`

export const cafeQuery = `*[_type == "cafe" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  description,
  seoTitle,
  seoDescription,
  reviewBody,
  _createdAt,
  _updatedAt,
  featuredImage,
  gallery,
  location->{
    _id,
    _type,
    cityName,
    slug,
    description
  },
  veganRating,
  veganComment,
  glutenFreeRating,
  glutenFreeComment,
  workabilityRating,
  workabilityComment,
  coffeeCraftsmanshipRating,
  coffeeCraftsmanshipComment,
  healthFocusRating,
  healthFocusComment,
  croissantRating,
  croissantComment,
  cakesAndPastriesRating,
  cakesAndPastriesComment,
  drinksRating,
  drinksComment,
  food,
  drinks,
  facilities,
  geoLocation,
  address,
  phone,
  phoneNumber,
  openingHours,
  email,
  website,
  instagram,
  facebook,
  specialty,
  visits,
  atmosphere {
    lighting,
    music {
      volume,
      genre,
      notes
    },
    vibe,
    vibeNotes,
    interiorDescription,
    indoorSeating,
    outdoorSeating,
    seatingTypes,
    seatingComfort,
    tableSize,
    spaceNotes,
    staff {
      friendliness,
      professionalism,
      attentiveness,
      notes
    }
  },
  workingFacilities {
    wifi {
      available,
      speedMbps,
      captivePortal,
      notes
    },
    plugSockets {
      availability,
      notes
    },
    laptopPolicy {
      allowed,
      notes
    },
    laptopFriendlyHeight,
    noiseLevel
  },
  toilets {
    available,
    cleanliness,
    acoustics,
    notes
  },
  menuNotes,
  itemsTried[] {
    name,
    category,
    rating,
    priceEur,
    notes
  }
}`

export const siteConfigQuery = `*[_type == "siteConfig"][0] {
  title,
  description,
  socialMedia
}`

export const locationsQuery = `*[_type == "location"] | order(cityName asc) {
  _id,
  _type,
  cityName,
  slug,
  description,
  seoTitle,
  seoDescription,
  bannerImages,
  mobileBannerImages,
  featuredImages
}`
