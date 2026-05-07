# INFOCERA LANDING PAGE - CUSTOMIZATION GUIDE

Complete guide to customize and personalize the Infocera landing page for your needs.

## 📝 Table of Contents

1. [Text & Content](#text--content)
2. [Colors & Branding](#colors--branding)
3. [Typography](#typography)
4. [Images & Media](#images--media)
5. [Sections & Layout](#sections--layout)
6. [Forms & Interactions](#forms--interactions)
7. [SEO & Meta Tags](#seo--meta-tags)
8. [Advanced Customization](#advanced-customization)

---

## 1. TEXT & CONTENT

### Company Name
**File:** `index.html`

```html
<!-- Find and replace -->
<span class="logo-text">INFOCERA</span>
<!-- Change to your company name -->
<span class="logo-text">YOUR COMPANY</span>
```

### Hero Title
```html
<h1 class="hero-title">
    Enterprise Solutions Built for
    <span class="gradient-text">High Performance</span>
</h1>
```

### Hero Subtitle
```html
<p class="hero-description">
    Update this text to match your value proposition
</p>
```

### Service Descriptions
Locate service cards and update:
```html
<h3 class="service-title">Web Development</h3>
<p class="service-description">
    [Your description here]
</p>
```

### Statistics
```html
<div class="stat-item">
    <span class="stat-number">200+</span>
    <span class="stat-label">Successful Projects</span>
</div>
```

### Footer Information
```html
<generic class="author-title">
    +91 8882824948
</generic>
<generic class="author-title">
    info@infocera.in
</generic>
```

---

## 2. COLORS & BRANDING

### Primary Color Theme

**File:** `css/styles.css`

Update the CSS variables at the top:

```css
:root {
    /* Change Primary Color */
    --primary: #3b82f6;           /* Main blue - change this */
    --primary-dark: #1e40af;      /* Darker shade */
    --primary-light: #60a5fa;     /* Lighter shade */
    
    /* Change Accent Color */
    --accent: #8b5cf6;            /* Purple accent - change this */
    --accent-dark: #6d28d9;       /* Darker accent */
}
```

### Example: Change to Green Theme

```css
:root {
    --primary: #10b981;           /* Emerald Green */
    --primary-dark: #059669;
    --primary-light: #6ee7b7;
    --accent: #14b8a6;            /* Teal */
    --accent-dark: #0d9488;
}
```

### Example: Change to Red Theme

```css
:root {
    --primary: #ef4444;           /* Red */
    --primary-dark: #991b1b;
    --primary-light: #f87171;
    --accent: #dc2626;            /* Dark Red */
    --accent-dark: #7f1d1d;
}
```

### Background Colors

```css
--bg-dark: #0f172a;              /* Main background */
--bg-darker: #0a0e27;            /* Darker sections */
--bg-light: #1e293b;             /* Light sections */
--bg-lighter: #334155;           /* Lighter backgrounds */
```

### Text Colors

```css
--text-primary: #f1f5f9;         /* Main text */
--text-secondary: #cbd5e1;       /* Secondary text */
--text-muted: #94a3b8;           /* Muted text */
```

---

## 3. TYPOGRAPHY

### Font Selection

**File:** `index.html` (line with fonts link)

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
```

### Change Heading Font

Replace `Space+Grotesk` with any Google Font:
- `Poppins` - Modern and rounded
- `Montserrat` - Bold and geometric
- `Playfair+Display` - Elegant and serif
- `IBM+Plex+Sans` - Professional

Example:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">
```

Then update CSS:
```css
--font-heading: 'Poppins', sans-serif;
```

### Font Sizes

```css
/* In index.html, look for class names like: */
.hero-title {
    font-size: clamp(2.5rem, 6vw, 4rem);  /* Responsive sizing */
}

.section-title {
    font-size: clamp(1.875rem, 5vw, 3.5rem);
}
```

---

## 4. IMAGES & MEDIA

### Replace Placeholder Illustrations

**Hero Section SVG** - Replace SVG in HTML:

```html
<div class="hero-mockup">
    <svg viewBox="0 0 400 500" class="mockup-illustration">
        <!-- Replace entire SVG with your image or SVG -->
        <img src="assets/hero-image.png" alt="Your Company" />
    </svg>
</div>
```

### Add Real Images to Portfolio

```html
<div class="portfolio-image">
    <img src="assets/portfolio/project-1.jpg" alt="Project Title" />
</div>
```

### Update Service Icons

Replace SVG icons with custom SVGs or emoji:

```html
<div class="service-icon">
    <!-- Option 1: Emoji -->
    🚀
    
    <!-- Option 2: Image -->
    <img src="assets/icons/web-dev.svg" alt="Web Development" />
    
    <!-- Option 3: SVG -->
    <svg>...</svg>
</div>
```

### Add Logo Image

```html
<a href="#home" class="logo">
    <img src="assets/logo.png" alt="Infocera" style="height: 40px;" />
</a>
```

### Technology Stack Images

```html
<div class="tech-logo">
    <img src="assets/tech/aws.png" alt="AWS" />
</div>
```

---

## 5. SECTIONS & LAYOUT

### Hide/Show Sections

To hide a section, add `display: none` to the section:

```html
<!-- Hide testimonials section -->
<section id="testimonials" class="testimonials" style="display: none;">
```

Or edit CSS:
```css
.testimonials {
    display: none;
}
```

### Remove Service Cards

Delete the card from the services section:

```html
<!-- Remove this entire div -->
<div class="service-card">
    ...
</div>
```

### Add New Section

Template for adding new section:

```html
<section id="new-section" class="new-section">
    <div class="container">
        <div class="section-header text-center">
            <span class="section-label">SECTION LABEL</span>
            <h2 class="section-title">Section Title Here</h2>
            <p class="section-subtitle">Description of section</p>
        </div>
        
        <!-- Your content here -->
    </div>
</section>
```

Add CSS:
```css
.new-section {
    padding: var(--space-4xl) var(--container-padding);
    background: linear-gradient(180deg, transparent 0%, rgba(59, 130, 246, 0.05) 100%);
}
```

### Modify Section Order

Cut and paste sections in the HTML to reorder them. For example, move portfolio before testimonials:

```html
<!-- Original order -->
1. Portfolio section
2. Testimonials section

<!-- New order (cut testimonials and paste before portfolio) -->
1. Testimonials section
2. Portfolio section
```

---

## 6. FORMS & INTERACTIONS

### Update Contact Form Fields

```html
<!-- Add new field -->
<div class="form-group">
    <label for="industry">Industry *</label>
    <input type="text" id="industry" name="industry" required>
</div>

<!-- Change field type -->
<select id="service" name="service">
    <option>Select Service</option>
    <option>Web Development</option>
    <option>Mobile App</option>
</select>

<!-- Add textarea -->
<textarea id="message" name="message" rows="5"></textarea>
```

### Update Contact Form Processing

**File:** `js/script.js`

```javascript
// Modify form submission handler
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get new field values
    const industry = document.getElementById('industry').value.trim();
    const service = document.getElementById('service').value;
    
    // Add to form data
    const formData = { 
        name, 
        email, 
        phone, 
        company, 
        message,
        industry,      // NEW FIELD
        service        // NEW FIELD
    };
    
    // Send to your API
    console.log(formData);
});
```

### Update Newsletter Subscription

Modify newsletter form behavior:

```javascript
// In js/script.js
newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = newsletterForm.querySelector('input[type="email"]').value.trim();
    
    // Send to your newsletter service (Mailchimp, ConvertKit, etc.)
    try {
        const response = await fetch('/api/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });
        
        if (response.ok) {
            showNotification('Subscribed successfully!', 'success');
            newsletterForm.reset();
        }
    } catch (error) {
        showNotification('Subscription failed', 'error');
    }
});
```

---

## 7. SEO & META TAGS

### Update Page Title

**File:** `index.html`

```html
<title>Infocera - Premium Enterprise IT Solutions | Web, Cloud & AI</title>
<!-- Change to your company -->
<title>Your Company - Your Value Proposition</title>
```

### Update Meta Description

```html
<meta name="description" content="Infocera - Premium IT Solutions for Enterprise Technology...">
<!-- Change to -->
<meta name="description" content="Your Company - Your unique value proposition in 160 characters...">
```

### Update Open Graph Tags

```html
<meta property="og:title" content="Infocera - Enterprise Technology Solutions">
<meta property="og:description" content="...">
<meta property="og:image" content="https://www.infocera.in/og-image.png">
<meta property="og:url" content="https://www.infocera.in/">
```

### Update Keywords

```html
<meta name="keywords" content="IT Solutions, Enterprise Software, Cloud Services, Web Development, Mobile Apps, AI, DevOps">
```

### Update Canonical URL

```html
<!-- Add before closing </head> -->
<link rel="canonical" href="https://www.infocera.in/" />
```

---

## 8. ADVANCED CUSTOMIZATION

### Add Custom CSS

Create a new file `css/custom.css` and link it:

```html
<!-- At end of <head>, before </head> -->
<link rel="stylesheet" href="css/custom.css">
```

Add custom styles:
```css
/* Custom overrides */
.hero-title {
    font-size: 3rem !important;
}

.btn-primary {
    border-radius: 20px !important;
}
```

### Add Custom JavaScript

Create `js/custom.js`:

```javascript
// Custom functionality
document.addEventListener('DOMContentLoaded', () => {
    console.log('Custom script loaded');
    
    // Your custom code here
});
```

Link it in HTML:
```html
<script src="js/custom.js"></script>
```

### Add Dark/Light Mode Toggle

```html
<!-- Add toggle button in navbar -->
<button id="themeToggle" class="theme-toggle">🌙</button>
```

```javascript
// In js/script.js
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
    document.documentElement.setAttribute('data-theme', 
        document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
    );
});
```

### Add Animations with AOS Library

Include AOS library:

```html
<link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css" />
<script src="https://unpkg.com/aos@next/dist/aos.umd.js"></script>
```

Add to elements:

```html
<div class="service-card" data-aos="fade-up" data-aos-delay="200">
```

Initialize:

```javascript
AOS.init({
    duration: 800,
    offset: 100,
});
```

### Add Form Backend

Example with Formspree:

```javascript
// Replace form submission code with:
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Accept': 'application/json' },
    body: new FormData(contactForm)
});
```

Or with EmailJS:

```javascript
emailjs.init('YOUR_PUBLIC_KEY');

emailjs.sendForm('service_id', 'template_id', contactForm)
    .then(() => showNotification('Message sent!', 'success'))
    .catch(() => showNotification('Failed to send', 'error'));
```

### Add Multi-Language Support

Create language files:

```javascript
const translations = {
    en: {
        home: "Home",
        services: "Services",
        about: "About"
    },
    es: {
        home: "Inicio",
        services: "Servicios",
        about: "Acerca de"
    }
};

// Use in HTML
<span data-i18n="home">Home</span>

// JavaScript
document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = translations[currentLang][el.dataset.i18n];
});
```

---

## 🎨 QUICK CUSTOMIZATION CHECKLIST

- [ ] Update company name/logo
- [ ] Change primary color scheme
- [ ] Update hero title and description
- [ ] Change service offerings
- [ ] Add portfolio/case studies
- [ ] Update testimonials
- [ ] Modify footer contact info
- [ ] Update social media links
- [ ] Add analytics codes
- [ ] Test on mobile devices
- [ ] Check all links
- [ ] Verify form submission

---

## 💡 PRO TIPS

1. **Use CSS Custom Properties** for easy theme changes
2. **Keep content fresh** - Update testimonials quarterly
3. **Use high-quality images** - Replace SVG placeholders
4. **Monitor analytics** - Track what's working
5. **Test on real devices** - Check responsiveness
6. **Keep backups** - Version control everything
7. **Minify for production** - Use build tools
8. **Optimize images** - Reduce file sizes
9. **Enable caching** - Improve load times
10. **Update regularly** - Keep content current

---

**Happy Customizing! 🚀**

For questions or issues, contact info@infocera.in

Last Updated: May 2024
