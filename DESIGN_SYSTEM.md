# Athena Sols Design System

A comprehensive design system built around our beautiful **Dark Brown & Navy Blue** theme, providing consistent colors, typography, and components across the entire application.

## 🎨 Color Palette

### Primary Brand Colors
```css
--color-brand-primary: #411C0E     /* Dark brown (header, inspire, buttons) */
--color-brand-secondary: #5A2818   /* Medium brown */
--color-brand-tertiary: #6D3019    /* Lighter brown */
```

### Text Colors
```css
--color-text-primary: #2C3E50      /* Navy blue (main headlines) */
--color-text-secondary: #6B7280    /* Gray (subtext, descriptions) */
--color-text-accent: #411C0E       /* Dark brown (accent text) */
--color-text-light: #9CA3AF        /* Light gray */
--color-text-white: #FFFFFF        /* White text */
```

### Background Colors
```css
--color-bg-primary: #FAFAFA        /* Very light gray (main background) */
--color-bg-secondary: #FFFFFF      /* Pure white (cards, sections) */
--color-bg-glass: rgba(255, 255, 255, 0.95) /* Glass effect */
```

### Interactive States
```css
--color-hover-light: rgba(65, 28, 14, 0.1)   /* Light brown hover */
--color-hover-medium: rgba(65, 28, 14, 0.2)  /* Medium brown hover */
--color-active: #2E1409                       /* Darker brown (active) */
```

## 🎯 How to Use

### CSS Custom Properties (Recommended)
```css
.my-component {
  color: var(--color-text-primary);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-light);
}
```

### SCSS Variables (Legacy Support)
```scss
.my-component {
  color: $color-text-primary;
  background: $color-bg-secondary;
  border: 1px solid $border-color;
}
```

## 🌈 Utility Classes

### Text Colors
```html
<h1 class="text-primary">Navy Blue Heading</h1>
<p class="text-secondary">Gray body text</p>
<span class="text-accent">Brown accent text</span>
<p class="text-light">Light gray text</p>
<span class="text-white">White text</span>
```

### Background Colors
```html
<div class="bg-primary">Light gray background</div>
<div class="bg-secondary">White background</div>
<div class="bg-brand">Dark brown background</div>
<div class="bg-glass">Glass effect background</div>
```

### Border Colors
```html
<div class="border-light">Light brown border</div>
<div class="border-medium">Medium brown border</div>
<div class="border-dark">Dark brown border</div>
```

## 🔘 Button System

### Primary Button (Dark Brown Theme)
```html
<button class="btn btn-primary">Primary Action</button>
```

### Secondary Button
```html
<button class="btn btn-secondary">Secondary Action</button>
```

### Outline Button
```html
<button class="btn btn-outline">Outline Action</button>
```

## 🃏 Card System

### Basic Card
```html
<div class="card">
  <h3 class="card-title">Card Title</h3>
  <p class="card-text">Card content text</p>
</div>
```

### Interactive Card
```html
<div class="card hover-lift">
  <h3 class="card-title">Interactive Card</h3>
  <p class="card-text">Lifts on hover</p>
</div>
```

## 📝 Form Elements

### Input Fields
```html
<div class="form-group">
  <label class="form-label">Email Address</label>
  <input type="email" class="form-control" placeholder="Enter email">
</div>
```

### Textarea
```html
<div class="form-group">
  <label class="form-label">Message</label>
  <textarea class="form-control" rows="4" placeholder="Your message"></textarea>
</div>
```

## 🚨 Alert System

### Success Alert
```html
<div class="alert alert-success">Success message</div>
```

### Warning Alert
```html
<div class="alert alert-warning">Warning message</div>
```

### Error Alert
```html
<div class="alert alert-error">Error message</div>
```

### Info Alert
```html
<div class="alert alert-info">Info message</div>
```

## 🏗️ Section Layouts

### Standard Section
```html
<section class="section">
  <div class="container">
    <h2>Section Title</h2>
    <p>Section content</p>
  </div>
</section>
```

### Dark Section
```html
<section class="section section-dark">
  <div class="container">
    <h2>Dark Section Title</h2>
    <p>White text on dark brown background</p>
  </div>
</section>
```

### Glass Section
```html
<section class="section section-glass">
  <div class="container">
    <h2>Glass Effect Section</h2>
    <p>Backdrop blur with transparency</p>
  </div>
</section>
```

## ✨ Special Effects

### Gradient Text
```html
<h1 class="gradient-text">Beautiful Gradient Text</h1>
```

### Hover Effects
```html
<div class="hover-lift">Lifts on hover</div>
<div class="hover-glow">Glows on hover</div>
```

### Loading State
```html
<div class="loading">Content with shimmer effect</div>
```

## 🎭 Shadows

```css
var(--shadow-sm)    /* Small shadow: 0 1px 3px rgba(65, 28, 14, 0.1) */
var(--shadow-md)    /* Medium shadow: 0 4px 15px rgba(65, 28, 14, 0.15) */
var(--shadow-lg)    /* Large shadow: 0 8px 25px rgba(65, 28, 14, 0.2) */
var(--shadow-xl)    /* Extra large: 0 12px 40px rgba(65, 28, 14, 0.25) */
var(--shadow-glow)  /* Glow effect: 0 0 30px rgba(65, 28, 14, 0.3) */
```

## 🎨 Gradients

```css
var(--gradient-brand-primary)  /* Primary brown gradient */
var(--gradient-brand-accent)   /* Accent brown gradient */
var(--gradient-text-accent)    /* Text gradient */
```

## 📱 Responsive Typography

The design system includes responsive typography that scales beautifully across devices:

- **Desktop**: Full scale typography
- **Laptop** (≤1024px): Slightly reduced for better fit
- **Tablet** (≤768px): Medium scale for readability
- **Mobile** (≤480px): Optimized for small screens

## 🔧 Development Guidelines

### 1. Always Use Theme Variables
```css
/* ✅ Good */
.component {
  color: var(--color-text-primary);
  background: var(--color-bg-secondary);
}

/* ❌ Avoid */
.component {
  color: #2C3E50;
  background: #FFFFFF;
}
```

### 2. Leverage Utility Classes
```html
<!-- ✅ Good -->
<h2 class="text-primary">Title</h2>
<p class="text-secondary">Description</p>

<!-- ❌ Avoid custom styles -->
<h2 style="color: #2C3E50;">Title</h2>
```

### 3. Use Semantic Component Classes
```html
<!-- ✅ Good -->
<button class="btn btn-primary">Action</button>
<div class="card hover-lift">Content</div>

<!-- ❌ Avoid inline styles -->
<button style="background: #411C0E;">Action</button>
```

## 🎯 Component Examples

### Hero Section
```jsx
<section className="section">
  <div className="container">
    <h1 className="text-primary">INNOVATE. INTEGRATE.</h1>
    <h1 className="text-accent">INSPIRE.</h1>
    <h1 className="text-primary">TRANSFORMING YOUR DIGITAL FUTURE.</h1>
    <p className="text-secondary">We architect elite digital solutions...</p>
    <button className="btn btn-primary">Schedule a Consultation</button>
  </div>
</section>
```

### Service Card
```jsx
<div className="card hover-lift">
  <h3 className="card-title text-primary">AI Development</h3>
  <p className="card-text">Custom AI solutions for your business needs.</p>
  <button className="btn btn-outline">Learn More</button>
</div>
```

## 🎨 Accessibility

The design system ensures:
- **High contrast ratios** for text readability
- **Consistent focus states** with brand colors
- **Semantic color usage** for status messages
- **Scalable typography** for various reading preferences

## 🚀 Getting Started

1. Import the theme in your component:
```scss
@import '../../Styles/variable.scss';
```

2. Use CSS custom properties:
```css
.my-component {
  background: var(--color-bg-secondary);
  color: var(--color-text-primary);
  box-shadow: var(--shadow-md);
}
```

3. Apply utility classes:
```html
<div class="card bg-secondary text-primary border-light">
  Content with theme colors
</div>
```

## 🎯 Best Practices

1. **Consistency**: Always use theme variables instead of hardcoded colors
2. **Semantic Usage**: Use appropriate colors for their intended purpose
3. **Accessibility**: Ensure proper contrast ratios
4. **Performance**: Prefer utility classes over custom styles
5. **Maintainability**: Document any custom color usage

---

**Created with ❤️ by the Athena Sols team** 