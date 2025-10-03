import React from "react";
import Link from "next/link";
import { TiArrowRight } from "react-icons/ti";
import "./BlogGridSection.scss";

/**
 * A flexible blog grid section that can be configured with different layouts
 * 
 * @param {Object} props Component props
 * @param {Array} props.posts - Array of blog post objects to display
 * @param {string} props.title - Optional section title
 * @param {string} props.subtitle - Optional section subtitle 
 * @param {string} props.description - Optional description text
 * @param {string} props.layout - Layout style ('standard', 'asymmetric', 'masonry')
 * @param {number} props.columns - Number of columns (1-4)
 * @param {boolean} props.showMobileArrows - Whether to show arrow indicators on mobile
 * @param {boolean} props.roundedImages - Whether images should have rounded corners
 * @param {string} props.bgColor - Background color class
 * @returns {JSX.Element} The BlogGridSection component
 */
const BlogGridSection = ({
  posts = [],
  title = "",
  subtitle = "",
  description = "",
  layout = "standard",
  columns = 2,
  showMobileArrows = false,
  roundedImages = false,
  bgColor = "primary"
}) => {
  return (
    <div className={`blog-grid-section ${bgColor}`}>
      {/* Header Section (optional) */}
      {(title || subtitle || description) && (
        <div className="grid-header">
          {subtitle && <div className="grid-subtitle">{subtitle}</div>}
          {title && <h2 className="grid-title">{title}</h2>}
          {description && <p className="grid-description">{description}</p>}
        </div>
      )}

      {/* Blog Posts Grid */}
      <div className={`posts-grid layout-${layout} columns-${columns} ${roundedImages ? 'rounded-images' : ''}`}>
        {posts.map((post, index) => (
          <div key={index} className={`grid-item item-${index}`}>
            <Link href={post.link || '#'} className="post-link">
              {showMobileArrows && <TiArrowRight className="mobile-arrow" />}
              
              <div className="post-image-wrapper">
                <img
                  src={post.image}
                  className="post-image"
                  alt={post.title || `Blog post ${index + 1}`}
                />
                <div className="image-overlay"></div>
              </div>
              
              <div className="post-content">
                {post.category && (
                  <div className="post-category">{post.category}</div>
                )}
                <h3 className="post-title">{post.title}</h3>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogGridSection; 