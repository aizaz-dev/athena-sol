import React from 'react';
import Link from 'next/link';
import './BlogPostCard.scss';

const BlogPostCard = ({ post, featured = false }) => {
  return (
    <Link href={`/blog/${post.slug}`} className="blog-post-card">
      <div className={`blog-card-container ${featured ? 'featured' : ''}`}>
        <div className="blog-image-container">
          <img 
            src={post.thumbnailUrl} 
            alt={post.title} 
            className="blog-thumbnail" 
          />
          <div className="image-overlay"></div>
        </div>
        
        <div className="blog-content">
          {!featured && (
            <div className="blog-meta">
              <span className="blog-date">{post.date}</span>
              <span className="blog-divider">•</span>
              <span className="blog-read-time">{post.readTime}</span>
            </div>
          )}
          
          <h3 className="blog-title">{post.title}</h3>
          
          {featured && (
            <p className="blog-description">{post.description}</p>
          )}
          
          {!featured && (
            <div className="blog-category">
              <span>{post.category}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default BlogPostCard; 