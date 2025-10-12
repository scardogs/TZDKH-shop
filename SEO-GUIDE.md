# SEO Guide for TZDKH Website

This guide will help you ensure your site is properly indexed by Google and other search engines.

## ✅ What's Been Implemented

### 1. Meta Tags

- **Title tags** - Unique for each page
- **Description tags** - Compelling descriptions for search results
- **Keywords** - Relevant keywords for your content
- **Canonical URLs** - Prevents duplicate content issues
- **Robots meta** - Tells search engines to index your site

### 2. Open Graph & Social Media Tags

- Facebook/Open Graph tags for social sharing
- Twitter Card tags for Twitter sharing
- Preview images for social media (you'll need to create these)

### 3. Structured Data (JSON-LD)

- Schema.org markup for ClothingStore
- Helps Google understand your business
- Can enable rich results in search

### 4. Technical SEO Files

- **robots.txt** - Controls search engine crawling
- **sitemap.xml** - Lists all your pages for search engines
- **Security headers** - Improves site security and trust

## 📋 Steps to Deploy on Vercel

### 1. Update Your Domain

In the following files, replace `https://tzdkh.com` with your actual domain:

- `src/pages/index.js` (line 14)
- `src/pages/shop.js` (line 8)
- `public/robots.txt` (line 5)
- `public/sitemap.xml` (lines 3-4 and 8-9)

### 2. Create Social Media Images

Create these images and add them to the `public` folder:

- **og-image.jpg** - 1200x630px - For the homepage
- **og-image-shop.jpg** - 1200x630px - For the shop page
- **logo.png** - Your logo in PNG format

### 3. Deploy to Vercel

```bash
# Install Vercel CLI (if you haven't)
npm i -g vercel

# Deploy
vercel

# Or push to GitHub and connect to Vercel dashboard
git add .
git commit -m "Add SEO optimization"
git push
```

### 4. After Deployment

#### Submit to Google Search Console

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your property (your domain)
3. Verify ownership (Vercel makes this easy)
4. Submit your sitemap: `https://yourdomain.com/sitemap.xml`

#### Submit to Bing Webmaster Tools

1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters)
2. Add and verify your site
3. Submit your sitemap

#### Test Your SEO

- **Google Rich Results Test**: https://search.google.com/test/rich-results
- **Meta Tags Checker**: https://metatags.io/
- **Google PageSpeed Insights**: https://pagespeed.web.dev/
- **Mobile-Friendly Test**: https://search.google.com/test/mobile-friendly

## 🚀 Additional Optimizations

### 1. Add More Pages

The more quality content pages you have, the better for SEO:

- About page
- Blog/News section
- Individual product pages
- Contact page

### 2. Performance Optimization

- Optimize images (use WebP format)
- Enable caching
- Minimize JavaScript
- Use lazy loading

### 3. Content Strategy

- **Regular updates** - Update content regularly
- **Blog posts** - Create valuable content about fashion/style
- **Product descriptions** - Unique, detailed descriptions
- **Alt text** - Add alt text to all images

### 4. Backlinks

- Get featured on fashion blogs
- Social media presence (Instagram, Twitter, TikTok)
- Collaborate with influencers
- Press releases

### 5. Local SEO (if applicable)

- Add Google My Business listing
- Add location information
- Get reviews

## 📊 Monitoring

### Track Your Progress

- **Google Analytics** - Install GA4 to track visitors
- **Google Search Console** - Monitor search performance
- **Vercel Analytics** - Built-in analytics

### Key Metrics to Watch

- Organic search traffic
- Page load speed
- Bounce rate
- Conversion rate
- Search rankings for target keywords

## 🔍 How Long Until Google Indexes?

- **First crawl**: 1-7 days after submission
- **Regular indexing**: 2-4 weeks
- **Full ranking**: 3-6 months

Be patient! SEO takes time but is worth the investment.

## ⚠️ Important Notes

1. **Update sitemap.xml** whenever you add new pages
2. **Create unique meta descriptions** for each page
3. **Use HTTPS** (Vercel provides this automatically)
4. **Mobile-first** - Your site is already responsive
5. **Social media** - Update the social media links in index.js

## 📞 Need Help?

Common issues:

- If Google isn't indexing: Check robots.txt and submit sitemap
- If speed is slow: Optimize images and remove unused code
- If rankings are low: Focus on quality content and backlinks

## ✨ Quick Checklist

- [ ] Update domain URLs in all files
- [ ] Create og-image.jpg and logo.png
- [ ] Deploy to Vercel
- [ ] Connect custom domain
- [ ] Submit to Google Search Console
- [ ] Submit sitemap
- [ ] Set up Google Analytics
- [ ] Create social media accounts
- [ ] Update social media links in code
- [ ] Test on mobile devices
- [ ] Check page speed
- [ ] Start creating content

Good luck with your SEO! 🎉
