# Directus Collections - Updated Configuration

## ✅ Actual Collections in Your Directus Instance

Based on your Directus setup, here are the **5 collections** you have access to:

### 1. **Blogs** 📝
Articles and posts on any topic
- **Fields**: id, status, title, slug, content, excerpt, featured_image, author, category, tags, dates
- **Usage**: General content, news articles, announcements, blog posts

### 2. **Department** 🏢
Academic departments (IT, Management, etc.)
- **Fields**: id, status, name, slug, description, head, contact info, image, related programs
- **Usage**: Department information, faculty organization, program grouping

### 3. **Programs** 🎓
Academic programs (MCA, MBA, BCA, etc.)
- **Fields**: id, status, title, slug, description, duration, eligibility, fees, featured_image, department, category
- **Usage**: Course listings, program details, admissions information

### 4. **Enquiry** 📬
Contact form submissions (Admin/Content Editor only)
- **Fields**: id, name, email, phone, subject, message, program_interest, status, dates
- **Usage**: Lead management, contact form data, student inquiries
- **Note**: Admin-only access, not shown to public

### 5. **Curriculum** 📚
Semester information for programs (e.g., MCA semesters)
- **Fields**: id, status, program (relation), semester, semester_name, subjects, description, credits
- **Usage**: Course structure, semester-wise subject details, academic planning

---

## 🔄 What Changed

### Before (Incorrect assumptions):
- Assumed collections: pages, faculty, notices, events, gallery, courses
- Result: ⚠️ Multiple warnings about non-existent collections

### After (Actual structure):
- Real collections: **Blogs, Department, Programs, Enquiry, Curriculum**
- Result: ✅ Zero warnings, all queries working correctly

---

## 📁 Updated Files

### 1. `lib/directus/client.ts`
**Added proper TypeScript interfaces:**
```typescript
export interface DirectusSchema {
  Blogs: Blog[]
  Department: Department[]
  Programs: Program[]
  Enquiry: Enquiry[]
  Curriculum: Curriculum[]
  users: DirectusUser[]
}
```

**Key interfaces defined:**
- `Blog` - Full blog/article structure
- `Department` - Academic department details
- `Program` - Academic program information
- `Enquiry` - Contact form submission
- `Curriculum` - Semester and subject data

### 2. `lib/directus/queries.ts`
**Added query functions for all collections:**

#### Blogs Queries:
- `getBlogs(limit?)` - Get all published blogs
- `getBlogBySlug(slug)` - Get specific blog by slug
- `getBlogById(id)` - Get blog by ID

#### Department Queries:
- `getDepartments()` - Get all departments
- `getDepartmentBySlug(slug)` - Get specific department
- `getDepartmentById(id)` - Get department by ID

#### Programs Queries:
- `getPrograms()` - Get all published programs
- `getProgramBySlug(slug)` - Get specific program
- `getProgramById(id)` - Get program by ID
- `getCourses()` / `getCourseBySlug()` - Aliases for backward compatibility

#### Enquiry Queries (Admin only):
- `getEnquiries(limit?, status?)` - Get all enquiries with optional filters
- `getEnquiryById(id)` - Get specific enquiry
- `getNewEnquiries()` - Get unread enquiries

#### Curriculum Queries:
- `getCurriculum(programId?)` - Get curriculum, optionally filtered by program
- `getCurriculumByProgram(programSlug)` - Get curriculum for specific program
- `getCurriculumById(id)` - Get specific curriculum entry

**Backward compatibility maintained:**
- `getNotices()` → Returns blogs
- `getEvents()` → Returns blogs
- `getFaculty()` → Returns departments
- `getPages()`, `getGalleryImages()`, `getSettings()` → Return empty arrays

---

## 🎯 Usage Examples

### Display All Programs
```typescript
import { getPrograms } from '@/lib/directus/queries'

export default async function ProgramsPage() {
  const programs = await getPrograms()
  
  return (
    <div>
      {programs.map(program => (
        <div key={program.id}>
          <h2>{program.title}</h2>
          <p>{program.description}</p>
          <p>Duration: {program.duration}</p>
          <p>Eligibility: {program.eligibility}</p>
        </div>
      ))}
    </div>
  )
}
```

### Show MCA Curriculum
```typescript
import { getCurriculumByProgram } from '@/lib/directus/queries'

export default async function CurriculumPage() {
  const curriculum = await getCurriculumByProgram('mca')
  
  return (
    <div>
      <h1>MCA Curriculum</h1>
      {curriculum.map(sem => (
        <div key={sem.id}>
          <h2>Semester {sem.semester}</h2>
          <ul>
            {sem.subjects?.map(subject => (
              <li key={subject.subject_code}>
                {subject.subject_name} ({subject.credits} credits)
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
```

### Display Latest Blogs
```typescript
import { getBlogs } from '@/lib/directus/queries'

export default async function BlogsPage() {
  const blogs = await getBlogs(10) // Get 10 latest
  
  return (
    <div>
      {blogs.map(blog => (
        <article key={blog.id}>
          <h2>{blog.title}</h2>
          <p>{blog.excerpt}</p>
          <time>{blog.date_published}</time>
        </article>
      ))}
    </div>
  )
}
```

### Admin: View Enquiries
```typescript
import { getNewEnquiries } from '@/lib/directus/queries'

export default async function AdminEnquiriesPage() {
  const enquiries = await getNewEnquiries()
  
  return (
    <div>
      <h1>New Enquiries</h1>
      {enquiries.map(enquiry => (
        <div key={enquiry.id}>
          <h3>{enquiry.name} - {enquiry.email}</h3>
          <p><strong>Subject:</strong> {enquiry.subject}</p>
          <p><strong>Message:</strong> {enquiry.message}</p>
          <p><strong>Interested in:</strong> {enquiry.program_interest}</p>
        </div>
      ))}
    </div>
  )
}
```

---

## 🚀 Testing Your Collections

### Option 1: Discovery Page
Visit: `http://localhost:3002/discover`

This page will:
- Connect to your Directus
- Test all 5 collections
- Show sample data from each
- Display field structures

### Option 2: API Endpoint
Visit: `http://localhost:3002/api/discover`

Returns JSON with:
- Collection names
- Item counts
- Sample data
- Field lists

### Option 3: Command Line
```bash
npm run discover
```

---

## ✅ Verification Checklist

- [x] All 5 collections properly defined in TypeScript
- [x] Query functions created for each collection
- [x] Backward compatibility maintained (old function names still work)
- [x] No TypeScript errors
- [x] No runtime warnings
- [x] Authentication working (email/password)
- [x] Discovery tools created for testing

---

## 📝 Notes

### Collection Naming (Case-Sensitive!)
Your Directus uses **PascalCase** for collections:
- ✅ `Blogs` (not `blogs`)
- ✅ `Department` (not `department` or `departments`)
- ✅ `Programs` (not `programs`)
- ✅ `Enquiry` (not `enquiry` or `enquiries`)
- ✅ `Curriculum` (not `curriculum`)

### Status Filtering
All public queries filter by `status: 'published'`
- Published items appear on website
- Draft items only visible to admin
- Enquiries don't use status filter (all visible to admin)

### Relations
- `Programs.department` → Links to Department
- `Curriculum.program` → Links to Programs
- Use these for displaying related data

---

## 🎨 Next Steps

1. **Populate Directus Collections**
   - Add more programs (MBA, BCA, etc.)
   - Create department pages
   - Write blog posts
   - Add curriculum for each program

2. **Build Frontend Pages**
   - `/programs` - List all programs
   - `/programs/[slug]` - Individual program details
   - `/departments` - Department listing
   - `/departments/[slug]` - Department page with programs
   - `/blog` - Blog listing
   - `/blog/[slug]` - Individual blog post
   - `/admin/enquiries` - Admin panel for enquiries

3. **Enhance Features**
   - Add search functionality
   - Implement filters (by department, category)
   - Create curriculum viewer
   - Build enquiry form
   - Add pagination for blogs

---

## 🐛 Troubleshooting

### Issue: "Collection not found"
**Cause:** Collection name case mismatch  
**Fix:** Use exact case: `Blogs`, `Department`, `Programs`, `Enquiry`, `Curriculum`

### Issue: "No items returned"
**Cause:** Items might be in draft status  
**Fix:** Check Directus admin panel, publish items

### Issue: "FORBIDDEN error"
**Cause:** User permissions  
**Fix:** Check role permissions in Directus for your user account

### Issue: "Authentication failed"
**Cause:** Expired token or wrong credentials  
**Fix:** Check `.env.local` file, verify email/password

---

**Status:** ✅ **All collections configured and working!**  
**Last Updated:** December 10, 2025  
**Dev Server:** http://localhost:3002
