# INFOCERA LANDING PAGE - DEPLOYMENT GUIDE

Complete guide for deploying the Infocera premium landing page to various hosting platforms.

## 📋 Pre-Deployment Checklist

- [ ] All files downloaded/cloned locally
- [ ] Domain name purchased and configured
- [ ] SSL certificate ready (most hosts provide free SSL)
- [ ] Email credentials prepared for contact forms
- [ ] Analytics accounts created (Google Analytics, Clarity, etc.)
- [ ] All content updated (company info, services, portfolio)
- [ ] Links verified and working
- [ ] Performance tested (Lighthouse, PageSpeed)
- [ ] Mobile responsiveness verified
- [ ] Form handling configured

## 🚀 Platform-Specific Deployment Guides

---

### 1. NETLIFY (Recommended - Easiest)

#### Step 1: Connect Repository
1. Go to [Netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Choose GitHub, GitLab, or Bitbucket
4. Select your `prodesk_infocera` repository

#### Step 2: Configure Build Settings
- **Build command**: (leave empty)
- **Publish directory**: `.` (root directory)
- **Node version**: 16 or higher (optional)

#### Step 3: Deploy
```bash
# Or drag and drop entire folder into Netlify
# https://app.netlify.com/drop
```

#### Step 4: Configure Custom Domain
1. Go to **Site settings** → **Domain management**
2. Click **Add custom domain**
3. Enter your domain: `infocera.in`
4. Follow DNS configuration instructions
5. Update nameservers or add CNAME record

#### Step 5: Enable HTTPS
- Netlify automatically enables Let's Encrypt SSL

**Configuration Files Included:**
- `netlify.toml` - Build and cache configuration

**Advantages:**
- ✅ Free SSL certificate
- ✅ Automatic deployments on git push
- ✅ Global CDN
- ✅ Simple setup

**Estimated Cost:** $0-19/month

---

### 2. VERCEL (Quick & Modern)

#### Step 1: Import Project
1. Go to [Vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import Git repository
4. Select `prodesk_infocera` project

#### Step 2: Configure Settings
- **Framework Preset**: Other
- **Build Command**: (leave blank)
- **Output Directory**: (leave blank)
- **Install Command**: (leave blank)

#### Step 3: Deploy
- Click **Deploy** button
- Wait for deployment to complete

#### Step 4: Connect Custom Domain
1. Go to **Settings** → **Domains**
2. Add custom domain
3. Follow DNS setup wizard
4. Update nameservers

**Configuration Files Included:**
- `vercel.json` - Build and routing configuration

**Advantages:**
- ✅ Extremely fast global CDN
- ✅ Automatic HTTPS
- ✅ Preview deployments
- ✅ One-click rollbacks

**Estimated Cost:** $0-25/month

---

### 3. GitHub Pages (Free & Simple)

#### Step 1: Create Repository
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/infocera.git
git push -u origin main
```

#### Step 2: Enable GitHub Pages
1. Go to repository **Settings**
2. Scroll to **Pages**
3. Select **Source**: `main` branch
4. Select **Folder**: `/ (root)`
5. Click **Save**

#### Step 3: Add Custom Domain
1. In Pages settings, enter custom domain: `infocera.in`
2. Add DNS records (provided by GitHub):
   ```
   A: 185.199.108.153
   A: 185.199.109.153
   A: 185.199.110.153
   A: 185.199.111.153
   CNAME: username.github.io
   ```

#### Step 4: Enable HTTPS
- Check "Enforce HTTPS" after DNS resolves (may take 24 hours)

**Advantages:**
- ✅ 100% free
- ✅ No build process needed
- ✅ Automatic HTTPS
- ✅ GitHub integration

**Disadvantages:**
- ❌ Slower than commercial CDNs
- ❌ Limited customization

**Estimated Cost:** FREE

---

### 4. HEROKU (With Build Process)

#### Step 1: Install Heroku CLI
```bash
# Windows
choco install heroku-cli

# macOS
brew tap heroku/brew && brew install heroku

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

#### Step 2: Create Heroku App
```bash
heroku login
heroku create infocera-landing
```

#### Step 3: Configure Buildpack
```bash
heroku buildpacks:set heroku/static
```

#### Step 4: Deploy
```bash
git push heroku main
```

#### Step 5: Connect Domain
```bash
heroku domains:add infocera.in
```

**Advantages:**
- ✅ Easy deployment
- ✅ Free tier available
- ✅ Custom domain support

**Disadvantages:**
- ❌ Slower free tier
- ❌ May need to upgrade

**Estimated Cost:** $0-7/month

---

### 5. AWS S3 + CloudFront (Enterprise Grade)

#### Step 1: Create S3 Bucket
```bash
aws s3 mb s3://infocera-landing --region us-east-1
```

#### Step 2: Enable Static Hosting
```bash
aws s3 website s3://infocera-landing \
  --index-document index.html \
  --error-document index.html
```

#### Step 3: Upload Files
```bash
aws s3 sync . s3://infocera-landing \
  --exclude ".git/*" \
  --exclude "node_modules/*" \
  --exclude ".env"
```

#### Step 4: Create CloudFront Distribution
1. Go to CloudFront Console
2. Click "Create Distribution"
3. Origin: Your S3 bucket
4. Configure caching
5. Enable HTTPS
6. Add custom domain

#### Step 5: Update DNS
- Point `infocera.in` to CloudFront distribution

**Advantages:**
- ✅ Enterprise-grade security
- ✅ Global CDN (CloudFront)
- ✅ Highly scalable
- ✅ Advanced customization

**Disadvantages:**
- ❌ More complex setup
- ❌ Higher cost

**Estimated Cost:** $0.50-2/month + data transfer

---

### 6. TRADITIONAL WEB HOSTING (cPanel/Plesk)

#### Step 1: Upload Files via FTP
```bash
# Using FileZilla or similar FTP client
Host: ftp.infocera.in
Username: your-username
Password: your-password

# Upload all files from prodesk_infocera/ directory
```

#### Step 2: Configure Document Root
1. Access cPanel/Plesk
2. Set Document Root to `/public_html/`
3. Ensure `index.html` is in root directory

#### Step 3: Set Default Document
1. In cPanel, go to **Index Manager**
2. Make sure `index.html` is listed first

#### Step 4: Enable HTTPS
1. Go to **AutoSSL** or **Sectigo**
2. Install free Let's Encrypt certificate
3. Enable **Automatic renewal**

#### Step 5: Configure Email (Optional)
1. Create email accounts in cPanel
2. Configure SMTP for contact form handling
3. Test email delivery

**Advantages:**
- ✅ Full control
- ✅ Cheap ($5-15/month)
- ✅ cPanel support

**Disadvantages:**
- ❌ Manual management
- ❌ Slower performance
- ❌ No automatic deployments

**Estimated Cost:** $5-15/month

---

## 🔄 CI/CD PIPELINE (GitHub Actions)

Automatic deployment on code push:

### Step 1: Create Workflow
`.github/workflows/deploy.yml`:

```yaml
name: Deploy to Netlify

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v1.2
        with:
          publish-dir: '.'
          production-branch: main
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

### Step 2: Add Secrets
1. Go to **Settings** → **Secrets**
2. Add `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID`
3. Every push to `main` now auto-deploys!

---

## 🔒 DOMAIN CONFIGURATION

### Option 1: Nameserver Change (Easiest)
1. Go to domain registrar (GoDaddy, Namecheap, etc.)
2. Navigate to **DNS Settings**
3. Change nameservers to hosting provider's:
   - For Netlify: Use Netlify's nameservers
   - For Vercel: Use Vercel's nameservers
   - For GitHub Pages: Point to GitHub's IPs

### Option 2: CNAME Record
```
CNAME: infocera.in → your-host.netlify.app
A Record: 185.199.108.153 (GitHub Pages)
```

### Option 3: A Record
```
A: infocera.in → 1.2.3.4 (Your server IP)
```

---

## 📊 POST-DEPLOYMENT CHECKLIST

### Performance
- [ ] Test page load speed (Google PageSpeed Insights)
- [ ] Check Lighthouse score (target: 90+)
- [ ] Monitor Core Web Vitals
- [ ] Test on 3G connection

### Functionality
- [ ] Test all links (internal and external)
- [ ] Test contact form
- [ ] Test newsletter subscription
- [ ] Test mobile responsiveness
- [ ] Test on multiple browsers

### SEO
- [ ] Verify site in Google Search Console
- [ ] Verify site in Bing Webmaster Tools
- [ ] Submit sitemap.xml
- [ ] Check robots.txt is accessible
- [ ] Monitor search rankings

### Security
- [ ] Test SSL certificate (https://www.ssllabs.com)
- [ ] Verify security headers
- [ ] Test form security
- [ ] Check for mixed content warnings

### Analytics
- [ ] Google Analytics installed and working
- [ ] Verify event tracking
- [ ] Clarity.ms installed (if using)
- [ ] Test conversion tracking

---

## 🆘 TROUBLESHOOTING

### Issue: 404 Errors
**Solution:** Ensure `index.html` is in root directory and web server routes to it

### Issue: Styles Not Loading
**Solution:** Check CSS file path, clear browser cache, verify MIME types

### Issue: HTTPS Not Working
**Solution:** Wait 24 hours for DNS to propagate, renew certificate if expired

### Issue: Forms Not Working
**Solution:** Configure backend endpoint, verify CORS settings, check email credentials

### Issue: Slow Loading
**Solution:** Minimize CSS/JS, optimize images, enable caching, use CDN

### Issue: Email Not Sending
**Solution:** Configure SMTP, verify sender domain, check spam folder, test with admin email

---

## 🔄 MAINTENANCE

### Regular Tasks
- [ ] Monthly: Check analytics and performance
- [ ] Quarterly: Update content and portfolio
- [ ] Quarterly: Review and update testimonials
- [ ] Semi-annually: Update security headers
- [ ] Annually: Review and renew SSL certificate

### Monitoring
- [ ] Set up uptime monitoring (UptimeRobot, Pingdom)
- [ ] Enable error logging
- [ ] Monitor page performance
- [ ] Review visitor analytics

---

## 📞 SUPPORT

For deployment issues:
- Netlify Support: support@netlify.com
- Vercel Support: support@vercel.com
- GitHub Pages: https://github.com/orgs/github/discussions/categories/pages
- AWS Support: https://console.aws.amazon.com/support

---

**Deployment Ready! 🎉**

Choose your preferred platform from the options above and follow the step-by-step guide.

Last Updated: May 2024
