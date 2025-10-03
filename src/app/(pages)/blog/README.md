# Athena Sols Blog Documentation

This document provides an overview of the blog structure and guidelines for adding new content.

> **Important Migration Note**: The blog system has been updated to use dynamic routes with the `[slug]` folder. The individual blog post folders (like `figma-to-react-nextjs`) are no longer needed for routing purposes and can be safely removed after ensuring all content components are properly registered in the dynamic route system.

## Blog Structure

The blog is organized as follows:

```
/src/app/(pages)/blog/
├── [slug]/                 # Dynamic route for individual blog posts
│   ├── page.js             # Blog post template
│   └── blogpost.scss       # Blog post styles
├── blogHelper.js           # Blog data and helper functions
├── blog.scss               # Main blog styles
├── page.js                 # Main blog listing page
└── README.md               # This documentation
```

## Blog Components

```
/src/app/_components/BlogPages/
├── BlogPostCard/           # Reusable blog post card component
    ├── BlogPostCard.jsx    # Component for displaying blog cards
    └── BlogPostCard.scss   # Styles for blog cards
```

## Blog Components Structure

The blog section uses descriptively named components that clearly indicate their purpose, rather than numerical identifiers like "Blogfirst", "Blogthird", etc.

### Key Components

1. **BlogHeroSection**: Generic hero section with various layouts
2. **BlogGridSection**: Flexible grid layout for blog posts
3. **BlogCallToAction**: Call-to-action section with links

4. **BlogFeaturedGrid**: Showcases featured blog posts in a grid with a prominent heading
5. **BlogDestinationGuide**: Displays travel destinations with images and descriptions
6. **BlogNavigationLinks**: Navigation section with links to other parts of the blog/site

## Using the New Blog Components

### BlogFeaturedGrid

```jsx
import BlogFeaturedGrid from '../../_components/BlogLayouts/BlogFeaturedGrid/BlogFeaturedGrid';

// Example usage
<BlogFeaturedGrid
  title="Discover Insights"
  titleSecondLine="For Your Next Big Project"
  description="Dive into expert articles that guide you through the latest trends in web development."
  posts={featuredPosts}
  roundedImages={true}
  columns={3}
/>
```

**Props:**
- `title`: Main heading first part
- `titleSecondLine`: Optional second line of heading
- `description`: Description text below heading
- `posts`: Array of post objects to display
- `roundedImages`: Whether to show rounded corners on images
- `columns`: Number of columns (1-4)

### BlogDestinationGuide

```jsx
import BlogDestinationGuide from '../../_components/BlogLayouts/BlogDestinationGuide/BlogDestinationGuide';

// Example usage
<BlogDestinationGuide
  bannerImage="/britain-banner.jpg"
  categoryName="BRITAIN"
  categoryLink="/blog/destinations/britain"
  title="See the best of London and beyond"
  titleSecondLine="with our Britain guides"
  description="Enjoy the best experiences in some superb UK destinations along with our recommendations for where to stay."
  topDestinations={londonDestinations}
  accommodationGuides={londonAccommodation}
/>
```

**Props:**
- `bannerImage`: URL for the banner image
- `categoryName`: The category name shown above title
- `categoryLink`: Link for the category
- `title`: Main heading first part
- `titleSecondLine`: Second line of heading
- `description`: Description text below heading
- `topDestinations`: Array of top destinations
- `accommodationGuides`: Array of accommodation guides

### BlogNavigationLinks

```jsx
import BlogNavigationLinks from '../../_components/BlogLayouts/BlogNavigationLinks/BlogNavigationLinks';

// Example usage
<BlogNavigationLinks
  title="Where to next?"
  paragraphs={[
    {
      segments: [
        { type: 'text', content: 'Follow us on ' },
        { type: 'link', content: 'Instagram', url: '#', className: 'secondary' },
        { type: 'text', content: ' to keep up to date with our travels.' }
      ]
    },
    {
      segments: [
        { type: 'text', content: 'Check out our ' },
        { type: 'link', content: 'resources', url: '#', className: 'secondary' },
        { type: 'text', content: ' page for helpful links.' }
      ]
    }
  ]}
  width="medium"
  alignment="center"
/>
```

**Props:**
- `title`: The main heading text
- `paragraphs`: Array of paragraph objects with text segments and links
- `width`: Width of the content ('narrow', 'medium', 'wide')
- `alignment`: Text alignment ('left', 'center', 'right')

## Data Structures

### Post Object Structure (for BlogFeaturedGrid)

```javascript
{
  title: "Post Title",
  image: "/path/to/image.jpg",
  link: "/blog/post-slug"
}
```

### Destination Object Structure (for BlogDestinationGuide)

```javascript
{
  title: "23 Best Things To Do In London (+ Map & Tips)",
  image: "/blog/london.jpg",
  showMobileArrow: false, // Whether to show an arrow on mobile
  hideOnMobile: false // Whether to hide the image on mobile
}
```

### Paragraph Structure (for BlogNavigationLinks)

```javascript
{
  segments: [
    { type: 'text', content: 'This is plain text. ' },
    { type: 'link', content: 'This is a link', url: '/some-page', className: 'secondary' },
    { type: 'text', content: ' followed by more text.' }
  ]
}
```

## Styling

All components use SCSS files located in their respective folders. The SCSS follows a nested structure and uses variables from the main app.scss file.

## How to Add a New Blog Post

To add a new blog post:

1. Add the post data to the `blogPosts` array in `blogHelper.js`
2. Create the content for the post using markdown in the `_content/blogs` directory
3. Update the slug in the URL to match the post's slug

## Blog Post Rendering

Blog posts are rendered using a combination of:

1. Metadata from the `blogHelper.js` file
2. Content from markdown files or React components
3. Dynamic routing via the `[slug]` page component

## Image Guidelines

For optimal performance with simple hosting:

1. Use standard `<img>` tags (not Next.js Image component)
2. Keep image sizes reasonable (under 500KB if possible)
3. Use descriptive alt text for accessibility
4. Use consistent aspect ratios for blog thumbnails (ideally 16:9)

## Categories

Current blog categories include:

- Web Development
- Design & Development
- Content Management
- Technology

Feel free to add more categories as needed, but try to keep them consistent. 