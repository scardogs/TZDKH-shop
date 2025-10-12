# 🚀 Vercel Deployment Checklist

## Before Deployment

### 1. Update Domain URLs

Replace `https://tzdkh.com` with your actual Vercel domain in:

- [ ] `src/pages/index.js` (line 14)
- [ ] `src/pages/shop.js` (line 8)
- [ ] `public/robots.txt` (line 5)
- [ ] `public/sitemap.xml` (lines 3, 8)

### 2. Create Images (add to `public/` folder)

- [ ] `og-image.jpg` (1200x630px) - Homepage social share image
- [ ] `og-image-shop.jpg` (1200x630px) - Shop page social share image
- [ ] `logo.png` - Your brand logo

### 3. Update Social Media Links

In `src/pages/index.js`, update the social media URLs (lines 72-76):

- [ ] Instagram URL
- [ ] Facebook URL
- [ ] Twitter URL

## Deploy to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 2: GitHub + Vercel Dashboard

```bash
# Push to GitHub
git add .
git commit -m "Ready for deployment"
git push
```

Then:

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Click "Deploy"

## After Deployment

### Immediate (Day 1)

- [ ] Test all pages work correctly
- [ ] Check mobile responsiveness
- [ ] Verify images load properly
- [ ] Test navigation and links
- [ ] Check console for errors

### SEO Setup (Week 1)

- [ ] Submit to [Google Search Console](https://search.google.com/search-console)
- [ ] Submit sitemap: `https://yourdomain.com/sitemap.xml`
- [ ] Submit to [Bing Webmaster Tools](https://www.bing.com/webmasters)
- [ ] Test with [Google Rich Results](https://search.google.com/test/rich-results)
- [ ] Test with [Meta Tags Checker](https://metatags.io/)

### Analytics (Week 1)

- [ ] Set up Google Analytics 4
- [ ] Enable Vercel Analytics
- [ ] Set up conversion tracking

### Performance (Week 2)

- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] Check [GTmetrix](https://gtmetrix.com/)
- [ ] Test on real mobile devices
- [ ] Optimize any slow-loading images

### Marketing (Ongoing)

- [ ] Create social media accounts (Instagram, Twitter, TikTok)
- [ ] Share on social media
- [ ] Submit to fashion directories
- [ ] Reach out to fashion bloggers
- [ ] Consider paid ads (Google Ads, Facebook Ads)

## Environment Variables (if needed)

If you need to add API keys or secrets:

1. In Vercel Dashboard:

   - Go to Project Settings
   - Environment Variables
   - Add your variables

2. In your code, access with:

```javascript
process.env.YOUR_VARIABLE_NAME;
```

## Custom Domain Setup

1. In Vercel Dashboard:
   - Go to Project Settings
   - Domains
   - Add your custom domain
2. Update DNS records (Vercel will guide you)

3. After domain is connected, update all URLs in your code

## Common Issues

### Site not showing in Google?

- Wait 1-2 weeks
- Check robots.txt is accessible: `yourdomain.com/robots.txt`
- Verify sitemap is accessible: `yourdomain.com/sitemap.xml`
- Check Google Search Console for errors

### Images not loading?

- Check file paths are correct
- Ensure images are in `public/` folder
- Try hard refresh (Ctrl+Shift+R)

### Slow performance?

- Optimize images (compress, convert to WebP)
- Check Vercel Analytics for bottlenecks
- Remove unused dependencies

### Build fails?

- Check for console errors
- Verify all imports are correct
- Check Node version compatibility

## Support Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Google Search Console Help](https://support.google.com/webmasters)
- [Chakra UI Documentation](https://chakra-ui.com/docs)

## Success Indicators

After 1 month, you should see:

- ✅ Site indexed in Google
- ✅ Showing in search results for brand name
- ✅ Social media shares working
- ✅ Good mobile performance score (>80)
- ✅ Regular organic traffic

After 3 months:

- ✅ Ranking for product keywords
- ✅ Increasing organic traffic
- ✅ Good engagement metrics
- ✅ Conversions from organic search

Good luck! 🎉
