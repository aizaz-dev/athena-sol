'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import '../(pages)/blog/blog.scss';

// This component renders markdown content for blog posts
const BlogMarkdown = ({ content }) => {
  if (!content) {
    return <div className="blog-post-content">Content is loading...</div>;
  }

  return (
    <div className="blog-post-content markdown-content">
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        components={{
          // Customize heading rendering
          h1: ({ node, ...props }) => <h1 className="markdown-h1" {...props} />,
          h2: ({ node, ...props }) => <h2 className="markdown-h2" {...props} />,
          h3: ({ node, ...props }) => <h3 className="markdown-h3" {...props} />,
          
          // Customize code blocks
          code: ({ node, inline, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
              <pre className="markdown-pre">
                <code className="markdown-code" {...props}>
                  {children}
                </code>
              </pre>
            ) : (
              <code className="inline-code" {...props}>
                {children}
              </code>
            );
          },
          
          // Customize links to open in new tab if external
          a: ({ node, href, ...props }) => {
            const isExternal = href?.startsWith('http');
            return (
              <a 
                href={href}
                {...props}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="markdown-link"
              />
            );
          },
          
          // Customize images for responsive display
          img: ({ node, ...props }) => (
            <img 
              {...props} 
              className="markdown-image"
              loading="lazy"
              alt={props.alt || 'Blog post image'}
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default BlogMarkdown; 