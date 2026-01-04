# Deployment Guide - A Cup Story Website

This guide covers how to deploy the A Cup Story café website to various hosting platforms.

## Quick Deploy Options

### Vercel (Recommended)
Vercel is the recommended platform for Next.js applications with zero-configuration deployment.

#### Deploy via GitHub
1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Sign in with your GitHub account
4. Click "Import Project"
5. Select your repository
6. Click "Deploy"

#### Deploy via CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Netlify
1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"

### AWS Amplify
1. Push your code to GitHub
2. Visit AWS Amplify Console
3. Connect your repository
4. Build settings:
   - Build command: `npm run build`
   - Output directory: `.next`
5. Deploy

## Build Configuration

### Environment Variables
If you need environment variables (API keys, etc.), create a `.env.local` file:

```bash
# Example
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

Add environment variables in your hosting platform's dashboard.

### Build Commands
```bash
# Development
npm run dev          # Starts dev server at http://localhost:3000

# Production
npm run build        # Creates optimized production build
npm start            # Starts production server
```

## Pre-Deployment Checklist

- [ ] Test build locally: `npm run build`
- [ ] Verify all pages load correctly
- [ ] Test responsive design (mobile, tablet, desktop)
- [ ] Check all links and navigation
- [ ] Verify Google Maps integration works
- [ ] Test contact forms (if implemented)
- [ ] Check SEO meta tags
- [ ] Verify favicon and OG images exist
- [ ] Test on multiple browsers
- [ ] Check console for errors
- [ ] Test page load speed

## Domain Configuration

### Custom Domain Setup

1. **Purchase a domain** (e.g., acupstory.cafe from Namecheap, GoDaddy, etc.)

2. **Configure DNS** (Vercel example):
   - Add A record: `@` → `76.76.21.21`
   - Add CNAME: `www` → `cname.vercel-dns.com`

3. **Add domain in hosting platform**:
   - Go to project settings
   - Add custom domain
   - Wait for DNS propagation (24-48 hours)

### SSL Certificate
Most modern hosting platforms (Vercel, Netlify) automatically provide free SSL certificates.

## Performance Optimization

### Before Deployment
1. Optimize all images:
   ```bash
   # Use image optimization tools
   npm install -D sharp
   ```

2. Enable compression in hosting settings

3. Configure caching headers

4. Enable CDN if available

### After Deployment
1. Run Lighthouse audit
2. Check Core Web Vitals
3. Monitor loading times
4. Set up analytics (Google Analytics, etc.)

## SEO Setup

### Google Search Console
1. Visit [search.google.com/search-console](https://search.google.com/search-console)
2. Add your domain
3. Verify ownership
4. Submit sitemap

### Google My Business
1. Create/claim business listing
2. Add website URL
3. Keep information consistent with website
4. Add photos from gallery

### Local SEO
- Ensure NAP (Name, Address, Phone) consistency
- Get listed in local directories
- Encourage customer reviews

## Monitoring

### Analytics
Integrate Google Analytics or similar:
```typescript
// Add to app/layout.tsx in <head>
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

### Error Tracking
Consider using:
- Sentry for error tracking
- LogRocket for session replay
- Vercel Analytics for performance monitoring

## Maintenance

### Regular Updates
```bash
# Update dependencies
npm update

# Check for security issues
npm audit
npm audit fix
```

### Content Updates
- Update business hours in `/lib/constants.ts`
- Add new gallery images to `/public/images/`
- Update contact information as needed

## Troubleshooting

### Build Failures
1. Check build logs for errors
2. Verify all dependencies are installed
3. Test build locally: `npm run build`
4. Check Node.js version compatibility

### Deployment Issues
1. Clear build cache
2. Verify environment variables
3. Check hosting platform status
4. Review deployment logs

### Performance Issues
1. Optimize images
2. Enable caching
3. Use CDN
4. Minimize JavaScript bundle

## Backup Strategy

1. Keep code in GitHub/GitLab
2. Backup `/lib/constants.ts` separately
3. Save all images locally
4. Document all custom configurations

## Support Resources

- Next.js Documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Vercel Support: [vercel.com/support](https://vercel.com/support)
- Netlify Docs: [docs.netlify.com](https://docs.netlify.com)

## Cost Estimates

### Free Tier Options
- Vercel: Free for personal/hobby projects
- Netlify: Free for 100GB bandwidth/month
- GitHub Pages: Free (static export only)

### Paid Options (if needed)
- Vercel Pro: $20/month
- Netlify Pro: $19/month
- AWS Amplify: Pay as you go

## Quick Reference

### Vercel Deployment
```bash
npm i -g vercel
vercel login
vercel
```

### Update Live Site
```bash
git add .
git commit -m "Update content"
git push origin main
# Auto-deploys if connected to Git
```

---

Need help with deployment? Contact: hello@acupstory.cafe
