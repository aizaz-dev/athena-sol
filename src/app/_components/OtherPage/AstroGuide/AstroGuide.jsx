"use client";
import React from "react";
import Link from "next/link";
import "./astroGuide.scss";
import CodeAstroBash from "../../CodeBlock/CodeAstroBash";

const AstroGuide = () => {
  return (
    <div className="astro-guide-container">
      <div className="astro-intro">
        <p className="intro-text">
          Astro is a modern web framework that delivers lightning-fast websites
          with minimal JavaScript. It&apos;s perfect for content-focused sites like
          blogs, marketing pages, and documentation sites.
        </p>
        <p className="intro-links">
          This comprehensive guide will walk you through creating your first
          Astro application, from setup to deployment.{" "}
          <Link href="#" className="intro-link">
            Astro
          </Link>{" "}
          combines the best of{" "}
          <Link href="#" className="intro-link">
            static site generation
          </Link>{" "}
          with modern development practices.
        </p>
      </div>

      <div className="astro-content">
        <img
          src="/ai_experience/astro-framework.svg"
          alt="Astro Framework Overview"
          className="content-image"
        />

        <h1 className="main-heading">
          Getting Started with Astro: Your First Application
        </h1>
        <p className="content-text">
          Astro is revolutionizing how we build websites by shipping zero
          JavaScript by default while still supporting your favorite UI
          frameworks when you need them.
        </p>

        <h2 className="section-heading">
          What Makes Astro Special?
        </h2>
        <p className="content-text">
          Astro introduces a unique approach to web development that prioritizes
          performance without sacrificing developer experience.
        </p>

        <h3 className="sub-heading">Key Features:</h3>
        <ul className="content-list">
          <li>
            <strong className="list-strong">Component Islands:</strong>{" "}
            Interactive components load only when needed
          </li>
          <li>
            <strong className="list-strong">Zero JS by default:</strong>{" "}
            Ships HTML and CSS, adds JavaScript only when necessary
          </li>
          <li>
            <strong className="list-strong">Framework-agnostic:</strong>{" "}
            Use React, Vue, Svelte, or plain HTML
          </li>
          <li>
            <strong className="list-strong">Full-featured:</strong>{" "}
            Built-in optimizations, TypeScript support, and more
          </li>
          <li>
            <strong className="list-strong">Markdown support:</strong>{" "}
            Perfect for content-heavy sites and blogs
          </li>
        </ul>

        <h2 className="section-heading">
          Setting Up Your Development Environment
        </h2>
        <p className="content-text">
          Before we create our first Astro app, let&apos;s make sure you have
          everything you need installed on your system.
        </p>

        <h2 className="section-heading">
          Creating Your First Astro Project
        </h2>
        <p className="content-text">
          Now let&apos;s create a new Astro project using the official create-astro
          command. This will set up a new project with all the necessary files
          and dependencies.
        </p>

        <div className="code-section">
          <CodeAstroBash />
        </div>

        <h2 className="section-heading">
          Understanding the Project Structure
        </h2>
        <p className="content-text">
          After creating your Astro project, you&apos;ll see several important
          directories and files. Let&apos;s explore what each one does:
        </p>

        <ul className="content-list">
          <li>
            <code className="inline-code">src/</code>: This is where most of your code lives
          </li>
          <li>
            <code className="inline-code">src/pages/</code>: Contains all your page components and routes
          </li>
          <li>
            <code className="inline-code">src/layouts/</code>: Contains layout components
          </li>
          <li>
            <code className="inline-code">src/components/</code>: Contains reusable UI components
          </li>
          <li>
            <code className="inline-code">public/</code>: Static assets that will be copied to the build folder
          </li>
          <li>
            <code className="inline-code">astro.config.mjs</code>: Configuration file for Astro
          </li>
        </ul>

        <h2 className="section-heading">
          Running Your Development Server
        </h2>
        <p className="content-text">
          Once your project is created, navigate to the project directory and
          start the development server to see your Astro app in action.
        </p>

        <ul className="content-list">
          <li>Open your browser and navigate to http://localhost:4321</li>
          <li>You should see your new Astro application running</li>
          <li>Try making changes to see hot reloading in action</li>
          <li>Explore the example components and pages</li>
        </ul>

        <p className="content-text conclusion">
          Congratulations! You&apos;ve successfully created your first Astro
          application. From here, you can start building amazing, fast websites
          with minimal JavaScript and maximum performance.
        </p>

        <div className="next-steps">
          <h3 className="sub-heading">Next Steps:</h3>
          <ul className="content-list">
            <li>Explore Astro&apos;s component syntax and features</li>
            <li>Learn about routing and page creation</li>
            <li>Integrate your favorite UI framework</li>
            <li>Deploy your Astro site to production</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AstroGuide; 