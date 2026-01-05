/**
 * Directus Collection Discovery Script
 * Discovers ALL collections and their data in Directus
 */

require('dotenv').config({ path: '.env.local' });
const { createDirectus, rest, authentication, readItems } = require('@directus/sdk');

const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL;
const DIRECTUS_EMAIL = process.env.DIRECTUS_EMAIL;
const DIRECTUS_PASSWORD = process.env.DIRECTUS_PASSWORD;

console.log('\n🔍 DIRECTUS COLLECTION DISCOVERY\n');
console.log('='.repeat(60));

async function discoverCollections() {
  try {
    console.log('📡 Connecting to:', DIRECTUS_URL);
    
    const client = createDirectus(DIRECTUS_URL)
      .with(rest())
      .with(authentication('json'));
    
    console.log('🔐 Authenticating...');
    await client.login(DIRECTUS_EMAIL, DIRECTUS_PASSWORD);
    console.log('✅ Authentication successful\n');

    // Test common collection names for college websites
    const possibleCollections = [
      // Academic
      'programs', 'courses', 'departments', 'subjects', 'blogs',
      // Content
      'pages', 'articles', 'content', 'posts',
      // People
      'faculty', 'staff', 'teachers', 'employees',
      // Announcements
      'notices', 'announcements', 'news', 'updates',
      // Events & Media
      'events', 'calendar', 'gallery', 'images', 'media', 'files',
      // Students & Admissions
      'students', 'admissions', 'applications',
      // Configuration
      'settings', 'config', 'site_settings'
    ];

    console.log('🔍 Testing collections...\n');
    const existingCollections = [];
    
    for (const collectionName of possibleCollections) {
      try {
        const items = await client.request(
          readItems(collectionName, {
            limit: 1,
            fields: ['*']
          })
        );
        
        existingCollections.push({
          name: collectionName,
          count: items.length,
          hasData: items.length > 0,
          sample: items[0] || null
        });
        
        console.log(`✅ ${collectionName}: Found (${items.length > 0 ? 'has data' : 'empty'})`);
        
      } catch (error) {
        // Collection doesn't exist or no permission
        const status = error.message?.includes('FORBIDDEN') ? 'No permission' : 
                      error.message?.includes('not found') ? 'Does not exist' : 
                      'Inaccessible';
        console.log(`❌ ${collectionName}: ${status}`);
      }
    }

    // Summary
    console.log('\n' + '='.repeat(60));
    console.log('\n📊 SUMMARY\n');
    console.log(`Total accessible collections: ${existingCollections.length}`);
    
    if (existingCollections.length > 0) {
      console.log('\n✅ EXISTING COLLECTIONS:');
      existingCollections.forEach(col => {
        console.log(`\n📦 ${col.name}`);
        console.log(`   Items: ${col.count}`);
        if (col.hasData && col.sample) {
          console.log('   Sample fields:');
          Object.keys(col.sample).slice(0, 10).forEach(key => {
            const value = col.sample[key];
            const preview = typeof value === 'string' && value.length > 50 
              ? value.substring(0, 47) + '...' 
              : value;
            console.log(`     - ${key}: ${JSON.stringify(preview)}`);
          });
        }
      });

      // Generate TypeScript schema
      console.log('\n\n📝 SUGGESTED TypeScript SCHEMA:\n');
      console.log('export interface DirectusSchema {');
      existingCollections.forEach(col => {
        console.log(`  ${col.name}: any[]; // TODO: Define proper type`);
      });
      console.log('  users: DirectusUser[];');
      console.log('}');
    } else {
      console.log('\n⚠️  No accessible collections found. Check permissions.');
    }

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    if (error.errors) {
      console.error('Details:', JSON.stringify(error.errors, null, 2));
    }
    process.exit(1);
  }
}

discoverCollections();
