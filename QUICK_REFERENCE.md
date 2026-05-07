# INFOCERA LANDING PAGE - QUICK REFERENCE

Fast lookup for common tasks and commands.

## 🚀 START HERE

### Option 1: Local Testing (Immediate)
```bash
cd e:\prodesk_infocera
python -m http.server 8000
# Open browser: http://localhost:8000
```

### Option 2: Quick Deploy (5 minutes)
```bash
# Go to netlify.com
# Drag & drop the entire prodesk_infocera folder
# Done! Site is live
```

### Option 3: GitHub Pages (Free)
```bash
cd prodesk_infocera
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/infocera.git
git push -u origin main
# Enable Pages in GitHub Settings
```

---

## 📝 COMMON TASKS

### Change Colors
**File:** `css/styles.css` (Line 36-42)
```css
:root {
    --primary: #3b82f6;        /* Change this color */
    --primary-dark: #1e40af;
    --primary-light: #60a5fa;
}
```

### Change Company Name
**File:** `index.html` (Line 94, 1040)
```html
<span class="logo-text">YOUR COMPANY</span>
```

### Update Hero Title
**File:** `index.html` (Line 168)
```html
<h1 class="hero-title">
    Your custom headline here
</h1>
```

### Change Contact Info
**File:** `index.html` (Line 1040)
```html
<li><a href="tel:+919999999999">+91 9999999999</a></li>
<li><a href="mailto:contact@company.com">contact@company.com</a></li>
```

### Add Logo Image
**File:** `index.html` (Line 94)
```html
<a href="#home" class="logo">
    <img src="assets/logo.png" alt="Company Logo" style="height: 40px;">
</a>
```

### Add Service
**File:** `index.html` (After Line 405)
Copy any service card and modify:
```html
<div class="service-card">
    <div class="service-icon">
        <!-- Icon here -->
    </div>
    <h3 class="service-title">Your Service</h3>
    <p class="service-description">Description</p>
    <a href="#" class="service-link">Learn More →</a>
</div>
```

---

## 🔑 KEY FILES

| File | Purpose | Lines |
|------|---------|-------|
| index.html | Main page structure | 850+ |
| css/styles.css | All styling & design system | 1,200+ |
| js/script.js | Interactivity & animations | 550+ |
| README.md | Installation guide | - |
| DEPLOYMENT.md | Deploy to 6+ platforms | - |
| CUSTOMIZATION.md | How to customize | - |

---

## 🎨 COLOR QUICK REFERENCE

```
Primary (Blue):     #3b82f6
Dark (Navy):        #0f172a
Text (Light):       #f1f5f9
Text (Secondary):   #cbd5e1
Accent (Purple):    #8b5cf6
```

---

## 📱 RESPONSIVE BREAKPOINTS

```css
Desktop:  1024px and up
Tablet:   768px to 1023px
Mobile:   Below 768px
Small Mobile: 480px and down
```

---

## ⚡ PERFORMANCE COMMANDS

```bash
# Minify CSS & JS
npm run minify

# Check for linting issues
npm run lint

# Start development server
npm start

# Optimize all
npm run optimize
```

---

## 📊 ANALYTICS & SEO

### Google Analytics
Add to `<head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Bing Webmaster
```html
<meta name="msvalidate.01" content="YOUR_VERIFICATION_CODE" />
```

### Verify Sitemap
```
https://www.infocera.in/sitemap.xml
```

---

## 🔧 FORM INTEGRATION

### Formspree (Easiest)
1. Sign up at formspree.io
2. Create form
3. Update `js/script.js` line ~150:
```javascript
await fetch('https://formspree.io/f/YOUR_ID', {
    method: 'POST',
    body: new FormData(contactForm)
});
```

### Netlify Forms
Add to form:
```html
<form id="contactForm" name="contact" method="POST" netlify>
```

### Custom Backend
Update `js/script.js`:
```javascript
await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, message })
});
```

---

## 📧 NEWSLETTER INTEGRATION

### Mailchimp
```javascript
// Add Mailchimp form code to newsletter section
```

### ConvertKit
```html
<iframe src="https://your-convertkit-form" />
```

### Custom API
```javascript
await fetch('/api/subscribe', {
    method: 'POST',
    body: JSON.stringify({ email })
});
```

---

## 🌐 DOMAIN SETUP

### Netlify Domain
1. Add custom domain in Netlify settings
2. Update nameservers at registrar

### Vercel Domain
1. Add domain in Vercel
2. Follow DNS setup

### GitHub Pages
```
Add CNAME file with: infocera.in
Update DNS A records:
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

---

## 🆘 COMMON ISSUES & FIXES

### Styles Not Loading
```
❌ Check browser console (F12)
❌ Verify CSS file path
❌ Clear cache (Ctrl+Shift+Delete)
✅ Refresh page
```

### JavaScript Not Working
```
❌ Check if file exists: js/script.js
❌ Open DevTools console
❌ Look for errors
✅ Verify no JavaScript errors
```

### Forms Not Submitting
```
❌ Check form validation
❌ Verify backend endpoint
❌ Check email configuration
✅ Test with console.log()
```

### Mobile Not Responsive
```
❌ Check viewport meta tag
❌ Test on real device
❌ Check media queries
✅ Use Chrome DevTools device mode
```

---

## 📋 DEPLOYMENT CHECKLIST

- [ ] Content updated
- [ ] Links verified
- [ ] Forms configured
- [ ] Analytics added
- [ ] Mobile tested
- [ ] Performance checked
- [ ] SEO verified
- [ ] Security reviewed
- [ ] Backups created
- [ ] DNS configured
- [ ] SSL enabled
- [ ] Live tested

---

## 💡 TIPS & TRICKS

1. **Use browser DevTools** - F12 to inspect and debug
2. **Test on mobile** - Use Chrome DevTools device mode
3. **Check Lighthouse** - For performance/SEO scores
4. **Use VS Code** - For editing with extensions
5. **Keep backups** - Use Git for version control
6. **Monitor analytics** - Track user behavior
7. **Update content** - Keep site fresh
8. **Test forms** - Verify submissions work
9. **Check accessibility** - Use axe DevTools
10. **Minify for production** - Reduce file sizes

---

## 🔗 USEFUL LINKS

- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [CSS Tricks](https://css-tricks.com/)

---

## 📞 SUPPORT

For help:
- Review **README.md** for setup
- Check **DEPLOYMENT.md** for deployment
- See **CUSTOMIZATION.md** for customization
- Email: info@infocera.in
- Phone: +91 8882824948

---

**Last Updated: May 7, 2024**
