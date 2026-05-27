# 🎨 Customization Guide - She Can Foundation Website

This guide shows you how to easily customize the website to match your brand or preferences.

---

## 🎨 1. Changing Colors

### Location: `style.css` (Lines 1-10)

**Current Color Variables:**
```css
:root {
    --primary-color: #6C63FF;        /* Purple */
    --secondary-color: #FF5C8A;       /* Pink */
    --text-dark: #2D2D2D;             /* Dark Gray */
    --text-light: #666666;            /* Light Gray */
    --bg-light: #F9FAFB;              /* Very Light Gray */
    --white: #FFFFFF;                 /* White */
}
```

### To Change Colors:

**Example 1: Blue & Teal Theme**
```css
:root {
    --primary-color: #0066FF;         /* Blue */
    --secondary-color: #00D4FF;       /* Cyan */
    --text-dark: #001A33;             /* Dark Blue */
    --text-light: #666666;
    --bg-light: #F0F5FF;              /* Light Blue */
    --white: #FFFFFF;
}
```

**Example 2: Green & Yellow Theme (Eco-Friendly)**
```css
:root {
    --primary-color: #2ECC71;         /* Green */
    --secondary-color: #F1C40F;       /* Gold */
    --text-dark: #1C2833;
    --text-light: #555555;
    --bg-light: #ECFDF5;              /* Light Green */
    --white: #FFFFFF;
}
```

**Example 3: Orange & Red Theme (Energetic)**
```css
:root {
    --primary-color: #FF6B35;         /* Orange */
    --secondary-color: #F7931E;       /* Warm Orange */
    --text-dark: #2C3E50;
    --text-light: #555555;
    --bg-light: #FFF5F0;              /* Light Orange */
    --white: #FFFFFF;
}
```

---

## ✏️ 2. Changing Text & Content

### Location: `index.html`

**Hero Section Title (Line ~95):**
```html
<!-- FIND THIS: -->
<h1 class="hero-title">
    Empowering Women to<br><span class="gradient-text">Build a Better Future</span>
</h1>

<!-- CHANGE TO: -->
<h1 class="hero-title">
    Your New Title<br><span class="gradient-text">Your Subtitle</span>
</h1>
```

**Hero Section Subtitle (Line ~100):**
```html
<!-- FIND THIS: -->
<p class="hero-subtitle">
    Creating opportunities for education, leadership, and growth...
</p>

<!-- CHANGE TO: -->
<p class="hero-subtitle">
    Your organization's tagline or mission statement here.
</p>
```

**Organization Name (Line ~45):**
```html
<!-- FIND THIS: -->
<span>She Can</span>

<!-- CHANGE TO: -->
<span>Your Organization Name</span>
```

**Footer Organization Name (Line ~620):**
```html
<!-- FIND THIS: -->
<h4>She Can Foundation</h4>

<!-- CHANGE TO: -->
<h4>Your Foundation Name</h4>
```

**Contact Email (Line ~660):**
```html
<!-- FIND THIS: -->
<p><i class="fas fa-envelope"></i> hello@shecanfoundation.org</p>

<!-- CHANGE TO: -->
<p><i class="fas fa-envelope"></i> your.email@yourorg.org</p>
```

---

## 🖼️ 3. Changing Images

All images are currently from **Unsplash** (free stock photos).

### To Replace Images:

**Find in `index.html` and replace URLs:**

**Hero Image (Line ~115):**
```html
<!-- CURRENT: -->
<img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop" alt="Women Empowerment">

<!-- CHANGE TO: -->
<img src="path-to-your-image.jpg" alt="Your Image">
```

**All Gallery Images (Lines ~340-360):**
```html
<!-- Replace these URLs with your own images: -->
src="https://images.unsplash.com/photo-XXXXX?w=400&h=400&fit=crop"
```

### Free Image Resources:
- **Unsplash**: unsplash.com
- **Pexels**: pexels.com
- **Pixabay**: pixabay.com

---

## 🔤 4. Changing Fonts

### Current Fonts (from Google Fonts):
```css
font-family: 'Poppins', sans-serif;      /* Headings */
font-family: 'Montserrat', sans-serif;   /* Subheadings */
font-family: 'Inter', sans-serif;        /* Body text */
```

### To Change Fonts:

**Step 1: Choose New Fonts** from `fonts.google.com`

**Step 2: Update HTML** (Line ~7 in index.html)
```html
<!-- CURRENT: -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&family=Montserrat:wght@400;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

<!-- CHANGE TO YOUR NEW FONTS -->
```

**Step 3: Update CSS** (style.css)
```css
/* Find and replace font-family values */
font-family: 'Your New Font', sans-serif;
```

### Popular Font Combinations:
- **Modern**: Poppins, Inter, Montserrat (current)
- **Elegant**: Playfair Display, Raleway, Lato
- **Friendly**: Comfortaa, Quicksand, Nunito

---

## 🎯 5. Changing Button Styles

### Location: `style.css` (Lines ~50-70)

**Current Button Styles:**
```css
.btn {
    padding: 12px 30px;
    border-radius: 50px;           /* Very rounded */
    box-shadow: 0 5px 15px rgba(...);
}
```

**Make Buttons More Square:**
```css
.btn {
    border-radius: 8px;            /* Less rounded */
}
```

**Make Buttons Less Shadowy:**
```css
.btn {
    box-shadow: none;
    border: 2px solid var(--primary-color);
}
```

---

## 📐 6. Changing Section Spacing

### Location: `style.css`

**Increase Space Between Sections:**
```css
/* FIND: */
.about, .impact, .gallery { padding: 80px 0; }

/* CHANGE TO: */
.about, .impact, .gallery { padding: 120px 0; }
```

**Decrease Space Between Sections:**
```css
.about, .impact, .gallery { padding: 50px 0; }
```

---

## 🎬 7. Controlling Animations

### Location: `style.css`

**Disable All Animations:**
```css
/* Add at the beginning of style.css */
* {
    animation: none !important;
    transition: none !important;
}
```

**Slow Down Animations:**
```css
/* Change duration values */
:root {
    --transition: all 0.5s ease;  /* Default: 0.3s */
}

@keyframes float {
    /* Change: 6s → 10s */
    animation: float 10s ease-in-out infinite;
}
```

**Speed Up Animations:**
```css
:root {
    --transition: all 0.1s ease;  /* Faster */
}

@keyframes float {
    animation: float 3s ease-in-out infinite;
}
```

---

## 🌙 8. Adding Dark Mode

### Add to `style.css`:

```css
@media (prefers-color-scheme: dark) {
    :root {
        --text-dark: #FFFFFF;
        --text-light: #CCCCCC;
        --bg-light: #1A1A1A;
        --white: #2D2D2D;
    }
    
    body {
        background-color: #000000;
    }
}
```

---

## 📱 9. Changing Mobile Breakpoints

### Location: `style.css` (Bottom)

**Current Breakpoints:**
```css
@media (max-width: 768px) { ... }   /* Tablet */
@media (max-width: 480px) { ... }   /* Mobile */
```

**To Add More Breakpoints:**
```css
/* Large Desktop */
@media (min-width: 1440px) {
    .section-title { font-size: 56px; }
}

/* Large Tablet */
@media (max-width: 992px) {
    .hero-container { grid-template-columns: 1fr; }
}
```

---

## 🎭 10. Creating Alternate Color Themes

### Create Multiple Color Schemes:

**In `style.css`, add after `:root` block:**

```css
/* Theme 1: Default (Purple & Pink) */
:root {
    --primary-color: #6C63FF;
    --secondary-color: #FF5C8A;
}

/* Theme 2: Ocean (Blue & Teal) */
:root.theme-ocean {
    --primary-color: #0066FF;
    --secondary-color: #00D4FF;
}

/* Theme 3: Forest (Green & Brown) */
:root.theme-forest {
    --primary-color: #2D5F2E;
    --secondary-color: #8B6F47;
}
```

**To Switch Themes in JavaScript** (add to `script.js`):
```javascript
// Switch to ocean theme
document.documentElement.classList.add('theme-ocean');

// Switch back to default
document.documentElement.classList.remove('theme-ocean');
```

---

## 🏗️ 11. Changing Layout Structure

### Make Sections Full Width:
```css
.container {
    max-width: 100%;           /* Instead of 1200px */
    padding: 0 20px;
}
```

### Change Grid Columns:
```css
/* CURRENT: */
.about-grid { grid-template-columns: 1fr 1fr; }

/* CHANGE TO: */
.about-grid { grid-template-columns: 1fr; }    /* Single column */
.about-grid { grid-template-columns: 1fr 1fr 1fr; }  /* 3 columns */
```

---

## 📋 12. Quick Customization Checklist

- [ ] Update color palette in `:root`
- [ ] Change organization name in navbar and footer
- [ ] Update mission statement and taglines
- [ ] Replace images with your own
- [ ] Change contact email and phone
- [ ] Update social media links
- [ ] Modify button text
- [ ] Adjust spacing if needed
- [ ] Test responsiveness (F12 → Toggle Device Toolbar)
- [ ] Test all interactive elements

---

## 💾 Customization Template

**Save this template and fill in your details:**

```
Organization Name: ____________________
Organization Email: ____________________
Organization Phone: ____________________
Organization Address: ____________________

Primary Color: ____________________
Secondary Color: ____________________

Logo/Icon Font Awesome: ____________________

Main Heading: ____________________
Main Subheading: ____________________

About Section Title: ____________________
About Section Description: ____________________

Impact Cards (4):
1. ____________________
2. ____________________
3. ____________________
4. ____________________

Contact Form: Yes / No
Newsletter Signup: Yes / No
```

---

## 🚀 After Customization

1. **Test Everything**: Click all buttons, test all links
2. **Test on Mobile**: Use DevTools (F12) to test
3. **Check Images**: Ensure all images load correctly
4. **Validate HTML**: Use `https://validator.w3.org/`
5. **Test Accessibility**: Use keyboard navigation
6. **Performance**: Check page load speed

---

## 📚 Useful Resources

- **Color Picker**: `https://colorpicker.com/`
- **Google Fonts**: `https://fonts.google.com/`
- **Font Awesome Icons**: `https://fontawesome.com/icons`
- **Free Images**: `https://unsplash.com/`
- **Gradient Generator**: `https://www.colorgradient.net/`

---

## 🎓 Tips for Best Results

✅ Keep contrast high for readability  
✅ Use maximum 2-3 colors  
✅ Test on real devices  
✅ Don't over-animate  
✅ Keep file sizes small  
✅ Maintain mobile responsiveness  
✅ Keep consistent spacing  

---

## 📞 Common Questions

**Q: Can I change the number of sections?**  
A: Yes, add/remove `<section>` blocks in HTML and add corresponding CSS.

**Q: Can I add more testimonials?**  
A: Yes, duplicate `.testimonial-card` blocks in the testimonials section.

**Q: Can I change the gallery grid layout?**  
A: Yes, modify `grid-template-columns` in `.gallery-grid` CSS.

**Q: How do I add a background image?**  
A: Use `background-image: url('path-to-image.jpg');` in CSS.

**Q: Can I add animations to custom elements?**  
A: Yes, create new `@keyframes` in CSS and apply to elements.

---

**Happy Customizing! 🎨**

*For more advanced customization, refer to CSS and JavaScript documentation.*
