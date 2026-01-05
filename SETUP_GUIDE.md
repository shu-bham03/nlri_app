# 🚀 Quick Start Guide - NLRI College Website

This guide will help you get the NLRI College Website up and running in minutes.

## Prerequisites Checklist

- [ ] Node.js 18+ installed ([Download](https://nodejs.org/))
- [ ] npm installed (comes with Node.js)
- [ ] Directus instance URL
- [ ] Directus login credentials (email/password)

## Step-by-Step Setup

### Step 1: Install Dependencies

Open PowerShell in the project directory and run:

```powershell
cd c:\Users\Admin\Documents\nlri_app
npm install
```

This will install all required packages (~2-3 minutes).

### Step 2: Configure Environment

Create your `.env` file:

```powershell
Copy-Item .env.example .env
```

Open `.env` in your editor and fill in these values:

```env
# 👉 REQUIRED: Your Directus Instance URL
NEXT_PUBLIC_DIRECTUS_URL=https://your-directus-instance.com

# 👉 REQUIRED: Choose ONE authentication method

# Option 1: Email and Password
DIRECTUS_EMAIL=your-email@example.com
DIRECTUS_PASSWORD=your-password

# Option 2: Static Token (if you have one)
# DIRECTUS_STATIC_TOKEN=your-static-token-here

# 👉 OPTIONAL: Customize these
DIRECTUS_PROJECT_NAME="NLRI College Website"
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME="National Livelihood Resources Institute"
NODE_ENV=development
```

### Step 3: Verify Environment

Run this command to check if your environment is configured correctly:

```powershell
npm run dev
```

If you see environment errors, double-check your `.env` file.

### Step 4: Set Up Directus Collections

Log into your Directus admin panel and create these collections:

#### 1. Pages Collection

```
Collection Name: pages
Fields:
  - status (dropdown: published, draft, archived)
  - title (text)
  - slug (text, unique)
  - content (WYSIWYG)
  - meta_title (text, optional)
  - meta_description (text, optional)
  - featured_image (image, optional)
```

#### 2. Courses Collection

```
Collection Name: courses
Fields:
  - status (dropdown: published, draft)
  - title (text)
  - slug (text, unique)
  - description (textarea)
  - duration (text, optional)
  - eligibility (text, optional)
  - fees (text, optional)
  - featured_image (image, optional)
  - category (text, optional)
```

#### 3. Faculty Collection

```
Collection Name: faculty
Fields:
  - status (dropdown: published, draft)
  - name (text)
  - designation (text)
  - department (text, optional)
  - qualifications (text, optional)
  - email (text, optional)
  - phone (text, optional)
  - image (image, optional)
  - bio (textarea, optional)
  - sort (integer, optional)
```

#### 4. Notices Collection

```
Collection Name: notices
Fields:
  - status (dropdown: published, draft)
  - title (text)
  - content (textarea, optional)
  - file (file, optional)
  - link (text, optional)
  - date_published (datetime)
  - priority (dropdown: high, medium, low, optional)
  - category (text, optional)
```

#### 5. Events Collection

```
Collection Name: events
Fields:
  - status (dropdown: published, draft)
  - title (text)
  - description (textarea)
  - start_date (datetime)
  - end_date (datetime, optional)
  - location (text, optional)
  - image (image, optional)
  - category (text, optional)
  - registration_link (text, optional)
```

#### 6. Gallery Collection

```
Collection Name: gallery
Fields:
  - status (dropdown: published, draft)
  - title (text)
  - description (text, optional)
  - image (image, required)
  - category (text, optional)
  - sort (integer, optional)
```

### Step 5: Set Directus Permissions

⚠️ **Important**: Set permissions for public access

1. Go to Settings → Roles & Permissions
2. Select "Public" role
3. For each collection (pages, courses, faculty, notices, events, gallery):
   - Enable "Read" permission
   - Set filter: `status = "published"`

This allows the website to fetch published content without authentication issues.

### Step 6: Add Sample Content

Add at least one item to each collection with `status = "published"`:

- 1-2 Pages
- 2-3 Courses
- 3-4 Faculty members
- 2-3 Notices
- 1-2 Events
- 4-6 Gallery images

### Step 7: Start Development Server

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

You should see:
✅ Home page with all sections
✅ Navigation working
✅ Content loading from Directus

## Testing the Application

### Test Checklist

- [ ] Home page loads without errors
- [ ] All navigation links work
- [ ] Courses page shows courses from Directus
- [ ] Faculty page displays faculty members
- [ ] Notices page shows recent notices
- [ ] Events page displays upcoming events
- [ ] Gallery shows images
- [ ] Dark/Light mode toggle works
- [ ] Login page accessible at `/auth/login`
- [ ] Can login and access role-specific dashboard

### Test Authentication

1. Go to [http://localhost:3000/auth/login](http://localhost:3000/auth/login)
2. Enter a name
3. Select a role (Admin, Editor, or Student)
4. Click Login
5. You should be redirected to the appropriate dashboard

## Common Issues & Solutions

### Issue: "Environment Variable Error"

**Solution**: 
- Ensure `.env` file exists
- Check all required variables are filled
- Restart dev server with `Ctrl+C` then `npm run dev`

### Issue: "Failed to authenticate with Directus"

**Solution**:
- Verify Directus URL is correct
- Check email/password are correct
- Ensure Directus instance is running and accessible
- Try using a static token instead

### Issue: "No content showing on pages"

**Solution**:
- Add content to Directus collections
- Ensure content status is "published"
- Check Directus permissions for Public role
- Verify collection names match exactly

### Issue: Images not loading

**Solution**:
- Check Directus assets are publicly accessible
- Verify CORS settings in Directus allow your domain
- In Directus Settings → Project Settings → Security:
  - Add `http://localhost:3000` to allowed origins

### Issue: Build fails

**Solution**:
```powershell
# Clear .next folder
Remove-Item -Recurse -Force .next

# Reinstall dependencies
Remove-Item -Recurse -Force node_modules
npm install

# Try building again
npm run build
```

## Next Steps

Once everything is working:

1. **Customize Branding**
   - Update logo in `/public`
   - Change colors in `tailwind.config.ts`
   - Update site name in `.env`

2. **Add More Content**
   - Populate all Directus collections
   - Add real faculty photos
   - Create actual course descriptions

3. **Configure Email**
   - Set up contact form backend
   - Configure email notifications

4. **Set Up Analytics**
   - Add Google Analytics
   - Set up monitoring

5. **Deploy to Production**
   - See main README.md for deployment instructions

## Getting Help

If you're stuck:

1. Check the main `README.md` for detailed documentation
2. Review error messages carefully
3. Check Directus logs for API issues
4. Verify all environment variables
5. Ensure Directus collections are set up correctly

## Quick Commands Reference

```powershell
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint

# Run type checking
npm run type-check

# Run tests
npm run test

# Format code
npm run format
```

---

## 🎉 Success!

If you can see the home page with content from Directus, congratulations! Your NLRI College Website is now running successfully.

For detailed documentation, see the main `README.md` file.
