import "./blog.scss";
import React from "react";
import Script from "next/script";
import Link from "next/link";
import BlogPostCard from "../../_components/BlogPages/BlogPostCard/BlogPostCard";
import { getBlogsWithContent, getBlogCategories } from "./blogHelper";

export const metadata = {
  title: "Athena Sols Blog | Web Development Insights & Technology Guides",
  description: "Explore Athena Sols' expert blogs on web development, design, and technology. Find insights, tutorials, and guides for your next digital project.",
  keywords: "Athena Sols blog, web development, React, Next.js, WordPress migration, Figma to React, Astro framework, headless CMS, technology guides, software development",
  authors: [{ name: 'Athena Sols Team', url: 'https://athenasols.com/company/about' }],
  creator: 'Athena Sols',
  publisher: 'Athena Sols',
  category: 'Technology Blog',
  alternates: {
    canonical: 'https://athenasols.com/blog',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Athena Sols Blog | Web Development Insights & Technology Guides',
    description: 'Explore expert articles on web development, React, Next.js, WordPress migration, and modern tech solutions.',
    url: 'https://athenasols.com/blog',
    siteName: 'Athena Sols Blog',
    images: [
      {
        url: 'https://athenasols.com/blog-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Athena Sols Blog - Web Development & Technology Insights',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Athena Sols Blog | Web Development Insights',
    description: 'Expert articles on web development, React, Next.js, and modern tech solutions.',
    site: '@athenasols',
    creator: '@athenasols',
    images: [
      {
        url: 'https://athenasols.com/blog-og-image.jpg',
        alt: 'Athena Sols Blog',
      }
    ],
  },
  other: {
    'article:publisher': 'https://athenasols.com',
    'og:locale': 'en_US',
  }
};

export default function BlogHome() {
  // Get only blogs with content
  const blogsWithContent = getBlogsWithContent();
  
  // Get featured posts (first 2 since we only have 2 with content)
  const featuredPosts = blogsWithContent.slice(0, 2);
  
  // Get all blog categories
  const categories = getBlogCategories();

  // Generate structured data for blog homepage
  const blogStructuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Athena Sols Blog",
    "description": "Expert insights on web development, React, Next.js, WordPress migration, and modern technology solutions.",
    "url": "https://athenasols.com/blog",
    "publisher": {
      "@type": "Organization",
      "name": "Athena Sols",
      "logo": {
        "@type": "ImageObject",
        "url": "https://athenasols.com/logo.png"
      },
      "url": "https://athenasols.com"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://athenasols.com/blog"
    },
    "blogPost": blogsWithContent.map(post => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.description,
      "url": `https://athenasols.com/blog/${post.slug}`,
      "datePublished": new Date(post.date).toISOString(),
      "author": {
        "@type": "Organization",
        "name": "Athena Sols"
      },
      "image": post.thumbnailUrl || "https://athenasols.com/default-blog-thumbnail.jpg",
      "keywords": post.keywords?.join(', ') || ''
    }))
  };

  // Breadcrumb structured data
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://athenasols.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://athenasols.com/blog"
      }
    ]
  };

  // Organization structured data
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Athena Sols",
    "url": "https://athenasols.com",
    "logo": "https://athenasols.com/logo.png",
    "description": "Leading software development company specializing in web development, mobile apps, and AI solutions.",
    "sameAs": [
      "https://twitter.com/athenasols",
      "https://linkedin.com/company/athenasols",
      "https://github.com/athenasols"
    ]
  };
  
  return (
    <>
      {/* Google Analytics */}
      <Script
        id="gtag-script"
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-P8VX6M24K9"
      />
      <Script id="gtag-config">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-P8VX6M24K9');
        `}
      </Script>

      {/* Structured Data for SEO */}
      <Script
        id="structured-data-blog"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogStructuredData)
        }}
      />
      
      <Script
        id="structured-data-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData)
        }}
      />

      <Script
        id="structured-data-organization"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationData)
        }}
      />

      <div className="blog-container">
        {/* Breadcrumb Navigation */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <div className="container">
            <ol className="breadcrumb-list">
              <li className="breadcrumb-item">
                <Link href="/" className="breadcrumb-link">Home</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Blog
              </li>
            </ol>
          </div>
        </nav>

        {/* Blog Header */}
        <header className="blog-header">
          <div className="container">
            <h1 className="blog-main-title">Athena Sols Blog</h1>
            <p className="blog-description">
              Explore our collection of articles, tutorials, and insights on web development, 
              design, and technology. Stay updated with the latest trends and best practices.
            </p>
          </div>
        </header>
        
        {/* Featured Posts */}
        <section className="featured-posts-section" aria-labelledby="featured-posts-heading">
          <div className="container">
            <h2 id="featured-posts-heading" className="section-title">Featured Articles</h2>
            <div className="featured-posts-grid" role="list">
              {featuredPosts.map((post, index) => (
                <div key={index} role="listitem">
                  <BlogPostCard post={post} featured={true} />
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Blog Categories and All Posts */}
        <section className="all-posts-section" aria-labelledby="all-posts-heading">
          <div className="container">
            <div className="blog-layout">
              {/* Main Content - All Posts */}
              <main className="blog-main-content">
                <h2 id="all-posts-heading" className="section-title">All Articles</h2>
                <div className="posts-grid" role="list">
                  {blogsWithContent.map((post, index) => (
                    <article key={index} role="listitem">
                      <BlogPostCard post={post} />
                    </article>
                  ))}
                </div>
              </main>
              
              {/* Sidebar - Categories */}
              <aside className="blog-sidebar" aria-label="Blog categories">
                <div className="sidebar-widget">
                  <h3 className="widget-title">Categories</h3>
                  <nav aria-label="Blog categories navigation">
                    <ul className="category-list">
                      {categories.map((category, index) => (
                        <li key={index} className="category-item">
                          <span className="category-name">{category.name}</span>
                          <span className="category-count" aria-label={`${category.count} articles`}>
                            {category.count}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
