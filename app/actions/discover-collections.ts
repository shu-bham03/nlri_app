import { createDirectus, rest, authentication, readItems } from '@directus/sdk';

interface CollectionInfo {
  name: string;
  count: number;
  hasData: boolean;
  sample: any;
}

export async function discoverDirectusCollections() {
  'use server';
  
  const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL!;
  const DIRECTUS_EMAIL = process.env.DIRECTUS_EMAIL!;
  const DIRECTUS_PASSWORD = process.env.DIRECTUS_PASSWORD!;

  const client = createDirectus(DIRECTUS_URL)
    .with(rest())
    .with(authentication('json'));

  await client.login(DIRECTUS_EMAIL, DIRECTUS_PASSWORD);

  // Test the 5 actual collections from Directus
  const possibleCollections = [
    'blogs',        // Articles/posts on any topic
    'department',   // IT, Management, etc.
    'programs',     // MCA, MBA, etc.
    'enquiry',      // Admin-only contact forms
    'curriculum',   // Semester information
  ];

  const existingCollections: CollectionInfo[] = [];

  for (const collectionName of possibleCollections) {
    try {
      const items = await client.request(
        readItems(collectionName, {
          limit: 3,
          fields: ['Programs']
        })
      );

      existingCollections.push({
        name: collectionName,
        count: items.length,
        hasData: items.length > 0,
        sample: items[0] || null
      });
    } catch (error) {
      // Collection doesn't exist or no permission
      continue;
    }
  }

  return existingCollections;
}
