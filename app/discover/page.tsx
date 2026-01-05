import { discoverDirectusCollections } from '../actions/discover-collections';

export default async function DiscoverPage() {
  const collections = await discoverDirectusCollections();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Directus Collection Discovery</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Summary</h2>
          <p className="text-lg">
            Found <span className="font-bold text-primary">{collections.length}</span> accessible collections
          </p>
        </div>

        {collections.length > 0 ? (
          <div className="space-y-6">
            {collections.map((col) => (
              <div key={col.name} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold">{col.name}</h3>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                    {col.count} {col.count === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {col.hasData && col.sample && (
                  <div className="mt-4">
                    <h4 className="font-semibold mb-2">Sample Data:</h4>
                    <pre className="bg-gray-100 p-4 rounded overflow-auto text-sm">
                      {JSON.stringify(col.sample, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <p className="text-yellow-800">
              No accessible collections found. Check your Directus permissions.
            </p>
          </div>
        )}

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold mb-2">Suggested TypeScript Schema:</h3>
          <pre className="bg-white p-4 rounded overflow-auto text-sm">
{`export interface DirectusSchema {
${collections.map(col => `  ${col.name}: any[]; // TODO: Define proper type based on fields`).join('\n')}
  users: DirectusUser[];
}`}
          </pre>
        </div>
      </div>
    </div>
  );
}
