import React from "react";
import { Heading } from "../../Heading";
import Link from "next/link";
import "./BlogHeroSection.scss";

/**
 * A reusable blog hero section component that can display content in different layouts
 * 
 * @param {Object} props Component props
 * @param {string} props.title - The main heading to display
 * @param {string} props.subtitle - Optional subtitle to display below the heading
 * @param {string} props.description - Optional description text
 * @param {Array} props.posts - Array of blog post objects to display
 * @param {string} props.layout - Layout style ('grid', 'featured', etc.)
 * @param {number} props.columns - Number of columns in grid (1-4)
 * @param {boolean} props.showGradient - Whether to show gradient overlay on images
 * @param {string} props.bgColor - Background color (defaults to primary)
 * @returns {JSX.Element} The BlogHeroSection component
 */
const BlogHeroSection = ({ 
  title, 
  subtitle,
  description, 
  posts = [], 
  layout = 'grid',
  columns = 3,
  showGradient = true,
  bgColor = 'primary'
}) => {
  return (
    <div className={`blog-hero-section ${bgColor}`}>
      <div className="hero-container">
        <div className="hero-content">
          {/* Header Section */}
          {(title || subtitle || description) && (
            <div className="hero-text">
              {subtitle && <div className="hero-subtitle">{subtitle}</div>}
              {title && <Heading text1={title} text2={""} />}
              {description && <p className="hero-description">{description}</p>}
            </div>
          )}

          {/* Posts Grid */}
          {posts.length > 0 && (
            <div className={`hero-posts-grid columns-${columns} layout-${layout}`}>
              {posts.map((post, index) => (
                <Link href={post.link} key={index} className="post-item">
                  <div className="post-image-container">
                    <img
                      src={post.image}
                      className="post-image"
                      alt={post.title || `Blog post ${index + 1}`}
                    />
                    {showGradient && <div className="image-gradient"></div>}
                  </div>
                  <div className="post-content">
                    {post.category && (
                      <div className="post-category">{post.category}</div>
                    )}
                    <h2 className="post-title">{post.title}</h2>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogHeroSection; 