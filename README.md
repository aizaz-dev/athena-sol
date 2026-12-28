# Athena Sols Website

A modern, responsive corporate website built with Next.js, showcasing Athena Sols' digital transformation services including AI development, web development, custom software solutions, and more.

> This repository holds an earlier version of the [Athena Sols](https://athenasols.com) website. The current site is maintained in a separate private repository.

## 🚀 Features

- **Modern Next.js Architecture**: Built with Next.js 14+ for optimal performance
- **Responsive Design**: Mobile-first approach with seamless experience across all devices
- **Component-Based Structure**: Modular, reusable components for maintainable code
- **SCSS Styling**: Professional styling with SASS for better organization
- **SEO Optimized**: Meta tags, structured data, and performance optimization
- **Dynamic Blog System**: Markdown-based blog with custom components
- **Contact Forms**: Email integration with form validation
- **Animation Library**: Smooth animations with AOS (Animate On Scroll)
- **Icon Integration**: React Icons for consistent iconography

## 🏗️ Project Structure

```
src/
├── app/
│   ├── _components/          # All React components
│   │   ├── Home/            # Homepage sections
│   │   ├── Services/        # Service-related components  
│   │   ├── Company/         # Company/About components
│   │   ├── BlogLayouts/     # Blog layout components
│   │   ├── ContactUs/       # Contact form components
│   │   ├── Footer/          # Footer component
│   │   ├── Header/          # Navigation components
│   │   ├── ui/              # UI utilities (parallax, etc.)
│   │   └── index.js         # Centralized component exports
│   ├── (pages)/             # Next.js pages
│   │   ├── blog/            # Blog pages and helpers
│   │   ├── company/         # Company page
│   │   ├── contact/         # Contact page
│   │   ├── home/            # Home page
│   │   ├── industries/      # Industries page
│   │   ├── portfolio/       # Portfolio page
│   │   ├── services/        # Service pages
│   │   └── solution/        # Solutions page
│   ├── Styles/              # Global SCSS files
│   ├── utils/               # Utility functions
│   ├── globals.css          # Global styles
│   ├── layout.js            # Root layout
│   └── page.js              # Homepage
public/
├── ai_experience/           # AI-related images
├── chatbootdev/            # Chatbot development images
├── company/                # Company images
├── cutomdev/               # Custom development images
├── icons_svg/              # SVG icons
├── industry-Specialists/   # Industry specialist images
├── MobileAppDev/           # Mobile app development images
├── Projects_img/           # Portfolio project images
├── services/               # Service images
├── skills-icons/           # Technology stack icons
├── webdevelopmet/          # Web development images
└── why_choose/             # Why choose us images
```

## 🛠️ Technology Stack

- **Framework**: Next.js 14+
- **Language**: JavaScript (ES6+)
- **Styling**: SCSS/SASS
- **Icons**: React Icons
- **Animations**: AOS (Animate On Scroll)
- **Email**: EmailJS
- **Notifications**: React Toastify
- **Markdown**: React Markdown with remark-gfm
- **Linting**: ESLint
- **Package Manager**: npm

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd athena-sols-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your EmailJS credentials and other environment variables.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Component Usage

### Importing Components

Use the centralized index file for cleaner imports:

```javascript
import { Header, Footer, Hero, AiFaQ } from '../_components';
```

### Adding New Components

1. Create component in appropriate category folder
2. Follow naming convention: `ComponentName.jsx` + `ComponentName.scss`
3. Update the main `index.js` file to export your component
4. Use TypeScript-style prop validation where needed

### Blog System

The blog system supports:
- Markdown files in `src/app/_content/blogs/`
- Custom React components for specific blog posts
- Dynamic routing with `[slug]` pattern
- SEO optimization for each post

## 🎨 Styling Guidelines

- Use SCSS for all styling
- Follow BEM methodology for class naming
- Mobile-first responsive design
- Consistent color palette defined in `src/app/Styles/variable.scss`
- Component-specific styles should be co-located with components

## 🔍 SEO Features

- Dynamic meta tags for each page
- Open Graph and Twitter Card support
- Structured data markup
- Optimized image loading
- Sitemap generation
- Google Analytics integration

## 📧 Contact Form Setup

The contact forms use EmailJS. To set up:

1. Create an EmailJS account
2. Set up your email service
3. Create email templates
4. Add your credentials to environment variables:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main branch

### Other Platforms

1. Run `npm run build`
2. Upload the `out/` directory to your hosting provider
3. Configure environment variables on your platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is proprietary software owned by Athena Sols. All rights reserved.

## 📞 Support

For support, contact the development team at [support@athenasols.com](mailto:support@athenasols.com)

---

**Built with ❤️ by the Athena Sols Development Team**