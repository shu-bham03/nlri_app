import { z } from 'zod'

const envSchema = z.object({
  // Directus Configuration
  NEXT_PUBLIC_DIRECTUS_URL: z.string().url({
    message: 'NEXT_PUBLIC_DIRECTUS_URL must be a valid URL',
  }),
  DIRECTUS_EMAIL: z.string().email().optional(),
  DIRECTUS_PASSWORD: z.string().min(1).optional(),
  DIRECTUS_STATIC_TOKEN: z.string().optional(),
  
  // Project Configuration
  DIRECTUS_PROJECT_NAME: z.string().default('NLRI College Website'),
  NEXT_PUBLIC_SITE_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_SITE_NAME: z.string().default('National Livelihood Resources Institute'),
  
  // Environment
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
})

// Validate at least one auth method is provided
const validateAuth = (data: z.infer<typeof envSchema>) => {
  if (!data.DIRECTUS_STATIC_TOKEN && (!data.DIRECTUS_EMAIL || !data.DIRECTUS_PASSWORD)) {
    throw new Error(
      '❌ Authentication Error: You must provide either DIRECTUS_STATIC_TOKEN or both DIRECTUS_EMAIL and DIRECTUS_PASSWORD in your .env file'
    )
  }
  return data
}

function validateEnv() {
  try {
    const parsed = envSchema.parse({
      NEXT_PUBLIC_DIRECTUS_URL: process.env.NEXT_PUBLIC_DIRECTUS_URL,
      DIRECTUS_EMAIL: process.env.DIRECTUS_EMAIL,
      DIRECTUS_PASSWORD: process.env.DIRECTUS_PASSWORD,
      DIRECTUS_STATIC_TOKEN: process.env.DIRECTUS_STATIC_TOKEN,
      DIRECTUS_PROJECT_NAME: process.env.DIRECTUS_PROJECT_NAME,
      NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
      NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
      NODE_ENV: process.env.NODE_ENV,
    })

    return validateAuth(parsed)
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingVars = error.errors.map((e) => `  ❌ ${e.path.join('.')}: ${e.message}`)
      
      throw new Error(
        `\n${'='.repeat(80)}\n` +
        `🚨 ENVIRONMENT VARIABLE ERROR\n` +
        `${'='.repeat(80)}\n\n` +
        `The following environment variables are missing or invalid:\n\n` +
        `${missingVars.join('\n')}\n\n` +
        `📝 To fix this:\n` +
        `  1. Copy .env.example to .env: cp .env.example .env\n` +
        `  2. Fill in the required values in your .env file\n` +
        `  3. Restart your development server\n\n` +
        `${'='.repeat(80)}\n`
      )
    }
    throw error
  }
}

export const env = validateEnv()

// Type-safe environment variables
export type Env = z.infer<typeof envSchema>
