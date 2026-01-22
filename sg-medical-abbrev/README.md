# AbbrevLah! 🏥 - Singapore Medical Abbreviations Database

A comprehensive, searchable database of Singapore medical abbreviations, hospital names, healthcare system terms, and clinical abbreviations used in Singapore's healthcare system.

**Very Singaporean name lah!** 🇸🇬

## Features

✅ **Instant Search** - Fast client-side search across 100+ Singapore medical abbreviations
✅ **SEO Optimized** - Each abbreviation gets its own page for Google indexing
✅ **Mobile Responsive** - Works perfectly on phones, tablets, and desktops
✅ **Category Filtering** - Filter by hospitals, clinical terms, medications, etc.
✅ **Admin Panel** - Easy interface to add new abbreviations
✅ **AdSense Ready** - Placeholder spots for Google AdSense ads
✅ **Singapore-Specific** - SGH, TTSH, NUH, KKH, MOH, Medisave, and more!

## Quick Start (One-Command Deploy!)

### Option 1: Deploy to Vercel (Recommended - FREE!)

1. **Install Vercel CLI** (one-time only):
   ```bash
   npm install -g vercel
   ```

2. **Deploy the app**:
   ```bash
   cd sg-medical-abbrev
   vercel
   ```

3. **Follow the prompts**:
   - Login to Vercel (create free account if needed)
   - Answer the setup questions (just press Enter to accept defaults)
   - Wait 30-60 seconds
   - Your site is LIVE! 🎉

4. **Get your URL**:
   - Vercel will give you a URL like: `https://abbrevlah-xyz.vercel.app`
   - Your site is now accessible worldwide!

### Option 2: Run Locally (For Testing)

```bash
cd sg-medical-abbrev
npm install
npm run dev
```

Visit `http://localhost:3000` in your browser.

## Setting Up Google AdSense (For Revenue!)

1. **Apply for Google AdSense**:
   - Go to https://www.google.com/adsense
   - Sign up with your Google account
   - Add your website URL (your Vercel URL)
   - Wait for approval (usually 1-3 days)

2. **Add AdSense Code**:
   Once approved, Google will give you code snippets. Replace the placeholder divs in:
   - `app/page.js` (home page) - around line 175
   - `app/[slug]/page.js` (individual pages) - around line 95

   Replace this:
   ```html
   <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
     <p className="text-gray-500">📢 AdSense Advertisement Space</p>
   </div>
   ```

   With your AdSense code (wrapped in a div with same styling if needed)

3. **Redeploy**:
   ```bash
   vercel --prod
   ```

## Adding New Abbreviations

### Method 1: Via Admin Panel (Easy!)

1. Visit `https://your-site.vercel.app/admin`
2. Fill in the form:
   - **Abbreviation**: e.g., "CGH"
   - **Full Name**: e.g., "Changi General Hospital"
   - **Description**: Detailed explanation
   - **Category**: Choose from dropdown
   - **Related Terms**: Other abbreviation codes (comma-separated)
3. Click "Add Abbreviation"
4. Redeploy: `vercel --prod`

### Method 2: Edit JSON Directly

Edit `data/abbreviations.json` and add your entry:

```json
{
  "id": "your-abbrev",
  "abbreviation": "ABC",
  "full_name": "Your Full Name",
  "description": "Description here",
  "category": "Clinical Terms",
  "related": ["XYZ", "DEF"]
}
```

Then redeploy.

## SEO Optimization

The site is already optimized for Google:

- ✅ Each abbreviation has its own URL (e.g., `/sgh`, `/ttsh`)
- ✅ Unique meta titles and descriptions
- ✅ Semantic HTML structure
- ✅ Fast loading with Next.js
- ✅ Mobile-friendly

### To Improve Rankings:

1. **Submit to Google Search Console**:
   - Go to https://search.google.com/search-console
   - Add your site
   - Submit sitemap: `https://your-site.vercel.app/sitemap.xml` (you may need to generate this)

2. **Share on Social Media**:
   - Post on LinkedIn, Facebook groups for Singapore healthcare workers
   - Reddit: r/singapore, r/askSingapore
   - HardwareZone forums

3. **Build Backlinks**:
   - List on Singapore directories
   - Comment on healthcare blogs with your link

## Customization

### Change the Site Name

Edit `app/layout.js`:
```javascript
title: 'YourNameHere - Singapore Medical Abbreviations'
```

### Change Colors

The site uses a red theme (`bg-red-600`, `text-red-600`, etc.). To change:
1. Open any file in `app/` folder
2. Find and replace `red-` with your color (e.g., `blue-`, `green-`, `purple-`)

### Add More Categories

Just add new items to `data/abbreviations.json` with new category names. They'll automatically appear in the filter.

## Revenue Expectations

**Realistic Timeline:**
- **Month 1-2**: $0-50 (building traffic, AdSense approval)
- **Month 3-6**: $50-200 (Google starts ranking your pages)
- **Month 6-12**: $200-500 (established SEO, regular traffic)
- **Month 12+**: $500-1000+ (if you keep adding content and promoting)

**Keys to Success:**
1. **Add more abbreviations** - Aim for 500+ entries
2. **Promote on social media** - Target Singapore healthcare groups
3. **SEO optimization** - Keep adding content
4. **Be patient** - Passive income takes 6-12 months to build

## Tech Stack

- **Next.js 14** - React framework for SEO and performance
- **Tailwind CSS** - Modern, responsive styling
- **Vercel** - Free hosting with global CDN
- **Google AdSense** - Revenue generation

## Support

Need help? Check the `/admin` page for instructions or edit the README!

## License

Free to use and modify! Built with ❤️ for Singapore healthcare workers.

---

**Steady lah! Your passive income journey starts here! 🚀🇸🇬**
