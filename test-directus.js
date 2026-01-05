/**
 * Directus API Connection Test Script
 * Run this with: node test-directus.js
 */

// Load environment variables
require('dotenv').config({ path: '.env.local' });
const { createDirectus, rest, authentication, readItems } = require('@directus/sdk');


const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL;
const DIRECTUS_EMAIL = process.env.DIRECTUS_EMAIL;
const DIRECTUS_PASSWORD = process.env.DIRECTUS_PASSWORD;
const DIRECTUS_STATIC_TOKEN = process.env.DIRECTUS_STATIC_TOKEN;

console.log('\n🔍 DIRECTUS CONNECTION TEST\n');
console.log('='.repeat(50));
console.log('Configuration:');
console.log('  URL:', DIRECTUS_URL || '❌ MISSING');
console.log('  Email:', DIRECTUS_EMAIL ? '✅ Set' : '❌ Missing');
console.log('  Password:', DIRECTUS_PASSWORD ? '✅ Set' : '❌ Missing');
console.log('  Static Token:', DIRECTUS_STATIC_TOKEN ? '✅ Set' : '❌ Missing');
console.log('='.repeat(50));

async function testDirectusConnection() {
  if (!DIRECTUS_URL) {
    console.error('\n❌ Error: NEXT_PUBLIC_DIRECTUS_URL is not set in .env.local');
    process.exit(1);
  }

  try {
    console.log('\n📡 Step 1: Creating Directus client...');
    const client = createDirectus(DIRECTUS_URL)
      .with(rest())
      .with(authentication('json'));
    console.log('✅ Client created successfully');

    // Test authentication
    console.log('\n🔐 Step 2: Testing authentication...');
    let authToken = null;

    if (DIRECTUS_STATIC_TOKEN) {
      console.log('   Using static token authentication...');
      authToken = DIRECTUS_STATIC_TOKEN;
      await client.setToken(DIRECTUS_STATIC_TOKEN);
      console.log('✅ Static token set');
    } else if (DIRECTUS_EMAIL && DIRECTUS_PASSWORD) {
      console.log('   Using email/password authentication...');
      const response = await client.login(DIRECTUS_EMAIL, DIRECTUS_PASSWORD);
      
      if (response && response.access_token) {
        authToken = response.access_token;
        console.log('✅ Login successful');
        console.log('   Token preview:', authToken.substring(0, 20) + '...');
      } else {
        throw new Error('No access token received from login');
      }
    } else {
      throw new Error('No authentication credentials provided');
    }

    // First, discover what collections exist
    console.log('\n📚 Step 3: Discovering collections in Directus...');
    console.log('   Attempting to access known collection types...');

    // Test fetching collections
    console.log('\n📚 Step 4: Testing known collections...');
    
    const collections = ['programs', 'pages', 'faculty', 'notices', 'events', 'gallery'];
    
    for (const collection of collections) {
      try {
        console.log(`\n   Testing "${collection}" collection...`);
        const items = await client.request(
          readItems(collection, {
            limit: 5,
            fields: ['id', 'title', 'status']
          })
        );
        
        console.log(`   ✅ ${collection}: ${items.length} items found`);
        if (items.length > 0) {
          console.log(`      Sample: "${items[0].title || items[0].id}"`);
        }
      } catch (error) {
        console.log(`   ⚠️  ${collection}: ${error.message || JSON.stringify(error)}`);
        if (error.errors) {
          console.log(`      Errors:`, JSON.stringify(error.errors, null, 2));
        }
      }
    }

    // Test all programs (not just published)
    console.log('\n📖 Step 5: Testing ALL programs (with details)...');
    try {
      const allPrograms = await client.request(
        readItems('programs', {
          limit: -1
        })
      );
      console.log(`✅ Found ${allPrograms.length} total programs`);
      if (allPrograms.length > 0) {
        console.log('\nAll Programs:');
        allPrograms.forEach((prog, idx) => {
          console.log(`   ${idx + 1}. ID: ${prog.id}`);
          console.log(`      Title: ${prog.title || 'N/A'}`);
          console.log(`      Status: ${prog.status || 'N/A'}`);
          console.log(`      Slug: ${prog.slug || 'N/A'}`);
          console.log(`      Fields:`, Object.keys(prog).join(', '));
          console.log('');
        });
      }
    } catch (error) {
      console.log('❌ Error fetching all programs:', error.message || JSON.stringify(error));
    }

    // Test published items
    console.log('\n📖 Step 6: Testing published programs...');
    try {
      const programs = await client.request(
        readItems('programs', {
          filter: { status: { _eq: 'published' } },
          limit: 10
        })
      );
      console.log(`✅ Found ${programs.length} published programs`);
      if (programs.length > 0) {
        console.log('\nPrograms list:');
        programs.forEach((prog, idx) => {
          console.log(`   ${idx + 1}. ${prog.title || prog.id} (${prog.status})`);
        });
      }
    } catch (error) {
      console.log('❌ Error fetching published programs:', error.message || JSON.stringify(error));
      if (error.errors) {
        console.log('   Details:', JSON.stringify(error.errors, null, 2));
      }
    }

    console.log('\n' + '='.repeat(50));
    console.log('✅ TEST COMPLETED SUCCESSFULLY');
    console.log('='.repeat(50) + '\n');

  } catch (error) {
    console.log('\n' + '='.repeat(50));
    console.error('❌ TEST FAILED');
    console.log('='.repeat(50));
    console.error('\nError Details:');
    console.error('  Message:', error.message);
    console.error('  Type:', error.constructor.name);
    
    if (error.response) {
      console.error('  Status:', error.response.status);
      console.error('  Data:', JSON.stringify(error.response.data, null, 2));
    }
    
    if (error.stack) {
      console.error('\nStack Trace:');
      console.error(error.stack);
    }
    
    console.log('\n💡 Common Issues:');
    console.log('  1. Check if Directus URL is correct');
    console.log('  2. Verify email/password or static token');
    console.log('  3. Ensure collections exist in Directus');
    console.log('  4. Check if user has permission to access collections');
    console.log('  5. Verify network connection to Directus server\n');
    
    process.exit(1);
  }
}

// Run the test
testDirectusConnection();
