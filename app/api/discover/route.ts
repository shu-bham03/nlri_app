import { NextResponse } from 'next/server';
import { discoverDirectusCollections } from '../../actions/discover-collections';
import { writeFileSync } from 'fs';
import { join } from 'path';

export async function GET() {
  try {
    const collections = await discoverDirectusCollections();
    
    const result = {
      success: true,
      count: collections.length,
      collections: collections,
      suggestedSchema: collections.map(col => ({
        name: col.name,
        fields: col.sample ? Object.keys(col.sample) : []
      }))
    };
    
    // Write results to file for easy viewing
    const outputPath = join(process.cwd(), 'directus-discovery-results.json');
    writeFileSync(outputPath, JSON.stringify(result, null, 2));
    console.log('\n✅ Discovery results written to: directus-discovery-results.json\n');
    
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}
