import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import "./blogpost.scss";
import { getBlogsWithContent, getPostBySlug, getRelatedPosts, loadBlogContent } from "../blogHelper";
import Sidebar from "../../../_components/OtherPage/SideBar/Sidebar";
import Form from "../../../_components/OtherPage/Form/Form";
import BlogMarkdown from "../../../_components/BlogMarkdown";

// Import blog content components
import WordpresstoReact from "../../../_components/OtherPage/WordpresstoReact/WordpresstoReact";
import AstroGuide from "../../../_components/OtherPage/AstroGuide/AstroGuide";

// Component mapping - add new blog components here
const BlogComponents = {
  "transform-wordpress-to-react-nextjs": WordpresstoReact,
  "beginners-guide-to-astro-framework": AstroGuide,
  // Add more components as you create them for each blog post
};

// Default image for posts without thumbnails
const DEFAULT_THUMBNAIL = "https://firebasestorage.googleapis.com/v0/b/athena-sols.appspot.com/o/blogs%2Fdefault-blog-thumbnail.jpg?alt=media&token=default-token";

// Generate static paths for all blog posts
export async function generateStaticParams() {
  const blogsWithContent = getBlogsWithContent();
  return blogsWithContent.map(post => ({
    slug: post.slug
  }));
}

// Generate metadata for each blog post
export async function generateMetadata({ params }) {
  const { slug } = params;
  const post = getPostBySlug(slug);
  
  if (!post) {
    return {
      title: "Blog Post Not Found | Athena Sols",
      description: "The requested blog post could not be found. Explore our other tech articles and development guides.",
      robots: {
        index: false,
        follow: false,
      }
    };
  }

  const baseUrl = "https://athenasols.com";
  const postUrl = `${baseUrl}/blog/${slug}`;
  const imageUrl = post.thumbnailUrl || `${baseUrl}/default-blog-thumbnail.jpg`;
  
  return {
    title: `${post.title} | Athena Sols Blog`,
    description: post.description,
    keywords: post.keywords?.join(', ') || 'web development, software development, tech blog',
    authors: [{ name: 'Athena Sols Team', url: 'https://athenasols.com/company/about' }],
    creator: 'Athena Sols',
    publisher: 'Athena Sols',
    category: post.category,
    alternates: {
      canonical: postUrl,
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
      title: post.title,
      description: post.description,
      url: postUrl,
      siteName: 'Athena Sols Blog',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        }
      ],
      locale: 'en_US',
      type: 'article',
      publishedTime: new Date(post.date).toISOString(),
      modifiedTime: new Date(post.date).toISOString(),
      authors: ['Athena Sols Team'],
      section: post.category,
      tags: post.keywords || [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      site: '@athenasols',
      creator: '@athenasols',
      images: [
        {
          url: imageUrl,
          alt: post.title,
        }
      ],
    },
    other: {
      'article:author': 'Athena Sols Team',
      'article:published_time': new Date(post.date).toISOString(),
      'article:section': post.category,
      'article:tag': post.keywords?.join(',') || '',
    }
  };
}

export default async function BlogPost({ params }) {
  const { slug } = params;
  const post = getPostBySlug(slug);
  
  // If post not found, show 404
  if (!post) {
    notFound();
  }
  
  // Get related posts - ensure we get at least 3 if available
  let relatedPosts = getRelatedPosts(slug, 3);
  
  // If we don't have enough posts in the same category, get posts from any category
  if (relatedPosts.length < 3) {
    const blogsWithContent = getBlogsWithContent();
    const additionalPosts = blogsWithContent
      .filter(p => 
        p.slug !== slug && 
        !relatedPosts.some(rp => rp.slug === p.slug)
      )
      .slice(0, 3 - relatedPosts.length);
    
    relatedPosts = [...relatedPosts, ...additionalPosts];
  }
  
  // Load content based on content type
  let content = null;
  let ContentComponent = null;
  
  if (post.contentType === 'component') {
    ContentComponent = BlogComponents[slug];
  } else if (post.contentType === 'markdown') {
    content = await loadBlogContent(post);
  }

  // Generate structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "image": post.thumbnailUrl || "https://athenasols.com/default-blog-thumbnail.jpg",
    "author": {
      "@type": "Organization",
      "name": "Athena Sols",
      "url": "https://athenasols.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Athena Sols",
      "logo": {
        "@type": "ImageObject",
        "url": "https://athenasols.com/logo.png"
      }
    },
    "datePublished": new Date(post.date).toISOString(),
    "dateModified": new Date(post.date).toISOString(),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://athenasols.com/blog/${slug}`
    },
    "keywords": post.keywords?.join(', ') || '',
    "articleSection": post.category,
    "wordCount": post.wordCount || 1000,
    "timeRequired": post.readTime,
    "url": `https://athenasols.com/blog/${slug}`,
    "isPartOf": {
      "@type": "Blog",
      "name": "Athena Sols Blog",
      "url": "https://athenasols.com/blog"
    }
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
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://athenasols.com/blog/${slug}`
      }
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
        id="structured-data-article"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData)
        }}
      />
      
      <Script
        id="structured-data-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData)
        }}
      />

      <div className="blog-post-container">
        <div className="container">
          {/* Breadcrumb Navigation */}
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol className="breadcrumb-list">
              <li className="breadcrumb-item">
                <Link href="/" className="breadcrumb-link">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/blog" className="breadcrumb-link">Blog</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {post.title}
              </li>
            </ol>
          </nav>

          {/* Blog Header */}
          <header className="blog-post-header">
            <h1 className="blog-post-title">{post.title}</h1>
            <div className="blog-post-meta">
              <time dateTime={new Date(post.date).toISOString()} className="blog-post-date">
                {post.date}
              </time>
              <span className="blog-post-divider">•</span>
              <span className="blog-post-read-time">{post.readTime}</span>
              <span className="blog-post-divider">•</span>
              <span className="blog-post-category">{post.category}</span>
            </div>
            {post.keywords && (
              <div className="blog-post-tags" aria-label="Article tags">
                {post.keywords.map((keyword, index) => (
                  <span key={index} className="blog-post-tag">
                    {keyword}
                  </span>
                ))}
              </div>
            )}
          </header>
          
          <div className="blog-post-layout">
            {/* Main Content */}
            <main className="blog-post-main">
              {/* Featured Image */}
              <div className="blog-post-image-container">
                <img 
                  src={post.thumbnailUrl || DEFAULT_THUMBNAIL} 
                  alt={`${post.title} - Featured image`}
                  className="blog-post-featured-image"
                  loading="eager"
                  width="800"
                  height="400"
                />
              </div>
              
              {/* Article Content */}
              <article className="blog-post-content">
                {ContentComponent ? (
                  <ContentComponent />
                ) : content ? (
                  <BlogMarkdown content={content} />
                ) : (
                  <div className="blog-post-placeholder">
                    <p className="blog-post-description">{post.description}</p>
                    <p>Full content coming soon...</p>
                  </div>
                )}
              </article>
              
              {/* Related Posts - Always display if we have other posts */}
              {relatedPosts.length > 0 && (
                <section className="related-posts" aria-labelledby="related-posts-heading">
                  <h2 id="related-posts-heading" className="related-posts-title">
                    Related Articles
                  </h2>
                  <div className="related-posts-grid">
                    {relatedPosts.map((relatedPost, index) => (
                      <article key={index} className="related-post-card">
                        <Link href={`/blog/${relatedPost.slug}`} className="related-post-link">
                          <div className="related-post-image">
                            <img 
                              src={relatedPost.thumbnailUrl || DEFAULT_THUMBNAIL} 
                              alt={`${relatedPost.title} - Article thumbnail`}
                              loading="lazy"
                              width="300"
                              height="200"
                            />
                            {relatedPost.featured && (
                              <div className="related-post-featured">Featured</div>
                            )}
                          </div>
                          <div className="related-post-content">
                            <h3 className="related-post-title">{relatedPost.title}</h3>
                            <span className="related-post-category">{relatedPost.category}</span>
                            <span className="related-post-read-more">Read more</span>
                          </div>
                        </Link>
                      </article>
                    ))}
                  </div>
                </section>
              )}
              
              {/* Contact Form */}
              <section className="blog-post-form-section">
                <Form />
              </section>
            </main>
            
            {/* Sidebar */}
            <aside className="blog-post-sidebar" aria-label="Blog sidebar">
              <Sidebar />
            </aside>
          </div>
        </div>
      </div>
    </>
  );
} 