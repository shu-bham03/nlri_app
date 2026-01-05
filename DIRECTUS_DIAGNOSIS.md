# Directus Diagnosis and Cleanup Summary

## Date: January 2024

## Problem
The application was showing warnings for non-existent Directus collections:
```
⚠️  faculty collection does not exist in Directus
⚠️  notices collection does not exist in Directus
⚠️  events collection does not exist in Directus
⚠️  gallery collection does not exist in Directus
```

## Diagnosis Performed

### Actual Directus Configuration
- **URL**: https://api.nlri.cvruk.in
- **Authentication**: Email/password (shubham@gmail.com)
- **Status**: Connected and working

### Collections Found
✅ **programs** - Main collection (contains 1 item: MCA)
✅ **users** - System collection

### Collections NOT Found
❌ pages
❌ faculty
❌ staff
❌ teachers
❌ notices
❌ announcements
❌ events
❌ gallery
❌ courses (using programs instead)

## Changes Made

### 1. Updated `lib/directus/client.ts`

**Removed:**
- Interfaces for non-existent collections (Page, Course, Faculty, Notice, Event, Gallery, Settings)
- Duplicate `date_created` field in Program interface

**Kept:**
- `DirectusSchema` - Now only includes `programs` and `users`
- `Program` interface - Clean definition with all optional fields except core ones
- `DirectusUser` interface - For system users

### 2. Updated `lib/directus/queries.ts`

**Removed:**
- All `console.warn()` calls for non-existent collections
- Unused type imports

**Updated:**
- All query functions for non-existent collections now silently return empty data
- Added comments noting which collections don't exist yet
- getCourses() and getCourseBySlug() now alias to getPrograms()

### 3. Created Diagnostic Tools

**Files Created:**
- `app/actions/discover-collections.ts` - Server action for collection discovery
- `app/discover/page.tsx` - UI page for viewing discovered collections
- `app/api/discover/route.ts` - API endpoint for JSON results
- `discover-collections.js` - Standalone Node.js script
- `package.json` - Added "discover" npm script

## Current State

### ✅ Working Features
1. **Authentication**: Email/password login working
2. **Programs Collection**: Can read/write programs data
3. **No Warnings**: Application runs without collection warnings
4. **TypeScript**: No compilation errors
5. **Theme**: CVRU-inspired colors (orange-red, navy, gold)

### 📝 Schema Structure

```typescript
export interface DirectusSchema {
  programs: Program[]
  users: DirectusUser[]
}

export interface Program {
  id: string
  status: 'published' | 'draft'
  title: string
  slug: string
  description?: string
  duration?: string
  eligibility?: string
  fees?: string
  featured_image?: string
  category?: string
  date_created?: string
  date_updated?: string
}
```

### 🔄 Query Functions Behavior

| Function | Collection | Behavior |
|----------|-----------|----------|
| `getPrograms()` | programs | ✅ Fetches real data |
| `getProgramBySlug()` | programs | ✅ Fetches real data |
| `getCourses()` | - | Alias to getPrograms() |
| `getCourseBySlug()` | - | Alias to getProgramBySlug() |
| `getPages()` | pages | Returns `[]` silently |
| `getPageBySlug()` | pages | Returns `null` silently |
| `getFaculty()` | faculty | Returns `[]` silently |
| `getFacultyById()` | faculty | Returns `null` silently |
| `getNotices()` | notices | Returns `[]` silently |
| `getNoticeById()` | notices | Returns `null` silently |
| `getEvents()` | events | Returns `[]` silently |
| `getUpcomingEvents()` | events | Returns `[]` silently |
| `getEventById()` | events | Returns `null` silently |
| `getGalleryImages()` | gallery | Returns `[]` silently |
| `getSettings()` | settings | Returns `null` silently |

## Next Steps

### To Add Missing Collections

1. **Log into Directus Admin**: https://api.nlri.cvruk.in
2. **Create Collections** via Directus UI:
   - `pages` - For static pages (About, Contact, etc.)
   - `faculty` - For faculty members
   - `notices` - For announcements
   - `events` - For calendar events
   - `gallery` - For image galleries

3. **Update Schema** in `lib/directus/client.ts`:
   ```typescript
   export interface DirectusSchema {
     programs: Program[]
     pages: Page[]
     faculty: Faculty[]
     notices: Notice[]
     events: Event[]
     gallery: Gallery[]
     users: DirectusUser[]
   }
   ```

4. **Update Queries** in `lib/directus/queries.ts`:
   - Replace empty return statements with actual Directus queries
   - Remove "does not exist yet" comments

### Example: Adding Pages Collection

1. In Directus, create `pages` collection with fields:
   - id (Primary Key)
   - status (Dropdown: published/draft/archived)
   - title (String)
   - slug (String, unique)
   - content (Text)
   - meta_title (String)
   - meta_description (String)
   - featured_image (File)
   - date_created (Timestamp)
   - date_updated (Timestamp)

2. In `client.ts`, add interface:
   ```typescript
   export interface Page {
     id: string
     status: 'published' | 'draft' | 'archived'
     title: string
     slug: string
     content: string
     meta_title?: string
     meta_description?: string
     featured_image?: string
     date_created: string
     date_updated: string
   }
   ```

3. In `queries.ts`, replace:
   ```typescript
   export async function getPages() {
     return fetchDirectus(async () => {
       const client = await getDirectusClient()
       return client.request(
         readItems('pages', {
           filter: { status: { _eq: 'published' } },
           sort: ['sort', '-date_created']
         })
       )
     })
   }
   ```

## Testing

Run the discovery tool anytime to check collections:
```bash
npm run discover
```

Or visit: http://localhost:3000/api/discover

## Files Modified

- ✅ `lib/directus/client.ts` - Cleaned up schema and interfaces
- ✅ `lib/directus/queries.ts` - Removed warnings, silent returns
- ✅ `package.json` - Added discover script
- ✅ `.env.local` - Email/password auth working

## Files Created

- 📄 `app/actions/discover-collections.ts`
- 📄 `app/discover/page.tsx`
- 📄 `app/api/discover/route.ts`
- 📄 `discover-collections.js`
- 📄 `DIRECTUS_DIAGNOSIS.md` (this file)

## Conclusion

✅ **Warnings eliminated** - No more console warnings about missing collections
✅ **Clean codebase** - Only references to actual Directus collections
✅ **Silent fallbacks** - Functions for non-existent collections return empty data
✅ **Ready for expansion** - Easy to add new collections when needed
✅ **Working authentication** - Email/password login functional
✅ **Type-safe** - No TypeScript errors

The application is now running cleanly with only the collections that actually exist in Directus. When you're ready to add more collections, follow the "Next Steps" guide above.
