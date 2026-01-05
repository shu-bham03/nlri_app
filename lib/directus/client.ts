import { createDirectus, rest, authentication, readItems, readItem } from '@directus/sdk'
import { env } from '@/lib/env'
import { DirectusError } from '@/lib/errors'

// Define your Directus schema types - Based on actual collections
export interface DirectusSchema {
  blogs: Blog[]
  department: Department[]
  programs: Program[]
  enquiry: Enquiry[]
  curriculum: Curriculum[]
  users: DirectusUser[]
  news: News[]
}

// Blog interface - articles/posts on any topic
export interface Blog {
  id: string
  status: 'published' | 'draft'
  title: string
  slug?: string
  content?: string
  description?: string
  thumbnail?: string
  keywords?: string[]
  // author?: string
  date_created?: string
  date_updated?: string
}

// Department interface - IT, Management, etc.
export interface Department {
  id: string
  status: 'published' | 'draft'
  name: string
  slug: string
  description?: string
  head?: string
  email?: string
  phone?: string
  image?: string
  programs?: string[] // Related program IDs
  date_created?: string
  date_updated?: string
}

// Program interface - MCA, MBA, etc.
export interface Program {
  id: string
  status: 'published' | 'draft'
  title: string
  slug?: string
  thumbnail?: string // Thumbnail image
  description?: string
  content?: string // Full HTML content
  category?: string
  keywords?: string[] // SEO keywords
  department?: string // Related department ID
  duration?: number // Duration in months
  eligibility?: string
  fee?: number // Fee amount
  affiliate?: string // University affiliation (e.g., "aicte")
  facilitties?: Array<{ facility: string }> // Note: Directus uses "facilitties" (typo in schema)
  keyhighlight?: Array<{ highlight: string }> // Note: Directus uses "keyhighlight" (no underscore)
  facilities?: string[] // Backward compatibility
  key_highlights?: string[] // Backward compatibility
  brochure?: string // PDF brochure file ID
  curriculum?: number[] // Related curriculum IDs
  date_created?: string
  date_updated?: string
  user_created?: string
  user_updated?: string
  sort?: number | null
}

// Enquiry interface - Admin-only contact forms
export interface Enquiry {
  id: string
  name: string
  email?: string
  phone: string
  subject: string
  message: string
  program_interest?: string
  status: 'new' | 'contacted' | 'resolved' | 'spam'
  date_created: string
  date_updated?: string
}

// Curriculum interface - Semester information for programs
export interface Curriculum {
  id: string
  status: 'published' | 'draft'
  program: string // Related program ID (e.g., MCA)
  semester: number
  semester_name?: string // e.g., "Semester 1", "First Semester"
  subjects?: CurriculumSubject[]
  description?: string
  credits?: number
  date_created?: string
  date_updated?: string
}

export interface News {
  id: string
  status: 'published' | 'draft' | 'archived'
  menuLabel: string;
  title: string;
  subtitle?: string;
  media?: {
    image?: string;
    video?: string;
  };
  description?: string[];
  offerings?: {
    id: string;
    title: string;
    icon?: string;
  }[];
  highlights?: string[];
  cta?: {
    label: string;
    link: string;
  };
}

export interface CurriculumSubject {
  subject_name: string
  subject_code?: string
  credits?: number
  type?: 'theory' | 'practical' | 'project'
}

// Directus system user interface
export interface DirectusUser {
  id: string
  email: string
  first_name?: string
  last_name?: string
  role: {
    id: string
    name: string
  }
}

// Create Directus client
const client = createDirectus<DirectusSchema>(env.NEXT_PUBLIC_DIRECTUS_URL)
  .with(rest())
  .with(authentication('json'))

// Authentication state (static token applied directly to client when present)

/**
 * Authenticate with Directus using email/password or static token
 * Returns a JWT token for subsequent requests
 */
// export async function authenticateDirectus(): Promise<string> {
//   try {
//     // Check if we have a valid cached token
//     if (authToken && tokenExpiry && Date.now() < tokenExpiry) {
//       console.log('Using cached token')
//       return authToken
//     }

//     console.log('Authenticating with Directus...')

//     // Try static token first (requires manual token setting)
//     if (env.DIRECTUS_STATIC_TOKEN) {
//       console.log('Using static token')
//       authToken = env.DIRECTUS_STATIC_TOKEN
//       tokenExpiry = Date.now() + 24 * 60 * 60 * 1000 // 24 hours
//       // Manually set token in storage for static tokens
//       await client.setToken(env.DIRECTUS_STATIC_TOKEN)
//       return authToken
//     }

//     // Fall back to email/password authentication (auto-stores token)
//     if (env.DIRECTUS_EMAIL && env.DIRECTUS_PASSWORD) {
//       console.log('Logging in with email/password')
//       const response = await client.login(env.DIRECTUS_EMAIL, env.DIRECTUS_PASSWORD)
      
//       if (!response || !response.access_token) {
//         throw new DirectusError('Failed to authenticate with Directus')
//       }

//       authToken = response.access_token
//       // Set expiry to 14 minutes (tokens usually expire in 15 minutes)
//       tokenExpiry = Date.now() + 14 * 60 * 1000
      
//       console.log('Successfully authenticated with new token')
//       return response.access_token
//     }

//     throw new DirectusError('No authentication credentials provided')
//   } catch (error) {
//     console.error('Authentication failed:', error)
//     authToken = null
//     tokenExpiry = null
    
//     if (error instanceof DirectusError) {
//       throw error
//     }
    
//     throw new DirectusError(
//       `Failed to authenticate with Directus: ${error instanceof Error ? error.message : 'Unknown error'}`
//     )
//   }
// }

/**
 * Get authenticated Directus client
 */
export async function getDirectusClient() {
  // If a static token is provided, ensure the client uses it for all requests
  if (env.DIRECTUS_STATIC_TOKEN) {
    try {
      // setToken is idempotent for the same token
      await client.setToken(env.DIRECTUS_STATIC_TOKEN)
      // static token applied to client
    } catch (err) {
      console.error('Failed to set static Directus token on client:', err)
    }
  }

  return client
}

/**
 * Fetch data from Directus with error handling and retry logic
 */
// Note: The fetchDirectus helper was removed to simplify flow.
// Queries should call `getDirectusClient()` directly and handle errors locally if needed.

/**
 * Get asset URL from Directus
 */
export function getAssetUrl(assetId: string | undefined | null): string | null {
  if (!assetId) return null
  // If a static token is provided, append it to the asset URL so browsers can fetch
  // assets directly. Note: exposing a static token to the client is a security tradeoff.
  if (env.DIRECTUS_STATIC_TOKEN) {
    return `${env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${assetId}?access_token=${env.DIRECTUS_STATIC_TOKEN}`
  }

  return `https://directus-zg0oocoswkk4o8s4g0kcww4k.cvruk.in/assets/${assetId}`
}

export { client, readItems, readItem }
