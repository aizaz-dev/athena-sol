import React from "react";
import Link from "next/link";
import { Heading } from "../../Heading";
import "./BlogCallToAction.scss";

/**
 * A blog call-to-action component with configurable layout and links
 * 
 * @param {Object} props Component props
 * @param {string} props.title - The main heading text
 * @param {string} props.alignment - Text alignment ('left', 'center', 'right')
 * @param {Array} props.paragraphs - Array of paragraph objects with text and links
 * @param {Array} props.links - Array of link objects
 * @param {string} props.bgColor - Background color class
 * @param {string} props.width - Width of content ('narrow', 'medium', 'wide')
 * @returns {JSX.Element} The BlogCallToAction component
 */
const BlogCallToAction = ({
  title = "Where to next?",
  alignment = "center",
  paragraphs = [],
  links = [],
  bgColor = "primary",
  width = "medium"
}) => {
  return (
    <div className={`blog-cta ${bgColor}`}>
      <div className="cta-container">
        <div className={`cta-content ${alignment} width-${width}`}>
          {title && <Heading text1={title} text2={""} />}
          
          {/* Paragraphs with optional links */}
          {paragraphs.length > 0 && (
            <div className="cta-paragraphs">
              {paragraphs.map((paragraph, index) => (
                <p key={index} className="cta-paragraph">
                  {paragraph.text.split(/(\{link-\d+\})/).map((part, partIndex) => {
                    const linkMatch = part.match(/\{link-(\d+)\}/);
                    if (linkMatch) {
                      const linkIndex = parseInt(linkMatch[1], 10);
                      const link = links[linkIndex];
                      
                      if (link) {
                        return (
                          <Link 
                            key={partIndex} 
                            href={link.url} 
                            className={`cta-link ${link.className || ''}`}
                          >
                            {link.text}
                          </Link>
                        );
                      }
                      return part;
                    }
                    return part;
                  })}
                </p>
              ))}
            </div>
          )}
          
          {/* Standalone links */}
          {links.length > 0 && paragraphs.length === 0 && (
            <div className="cta-links">
              {links.map((link, index) => (
                <Link 
                  key={index} 
                  href={link.url} 
                  className={`cta-link standalone ${link.className || ''}`}
                >
                  {link.text}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogCallToAction; 