import React from 'react';
import './ThemeDemo.scss';

const ThemeDemo = () => {
  return (
    <div className="theme-demo">
      <div className="container">
        <h1 className="demo-title">Athena Sols Design System</h1>
        <p className="demo-subtitle">Beautiful Dark Brown & Navy Blue Theme</p>
        
        <div className="demo-grid">
          {/* Color Palette Section */}
          <div className="demo-section">
            <h2>Color Palette</h2>
            <div className="color-swatches">
              <div className="color-swatch bg-brand">
                <span>Brand Primary</span>
                <small>--color-brand-primary</small>
              </div>
              <div className="color-swatch" style={{backgroundColor: 'var(--color-brand-secondary)'}}>
                <span>Brand Secondary</span>
                <small>--color-brand-secondary</small>
              </div>
              <div className="color-swatch text-primary" style={{backgroundColor: 'var(--color-bg-secondary)'}}>
                <span>Text Primary</span>
                <small>--color-text-primary</small>
              </div>
              <div className="color-swatch" style={{backgroundColor: 'var(--color-text-secondary)', color: 'white'}}>
                <span>Text Secondary</span>
                <small>--color-text-secondary</small>
              </div>
            </div>
          </div>

          {/* Typography Section */}
          <div className="demo-section">
            <h2>Typography</h2>
            <h1>Heading 1 - Navy Blue</h1>
            <h2>Heading 2 - Navy Blue</h2>
            <h3 className="text-accent">Heading 3 - Brown Accent</h3>
            <p>Regular paragraph text in secondary gray color for optimal readability.</p>
            <p className="text-accent">Accent text in beautiful dark brown color.</p>
          </div>

          {/* Buttons Section */}
          <div className="demo-section">
            <h2>Buttons</h2>
            <div className="button-group">
              <button className="btn btn-primary">Primary Button</button>
              <button className="btn btn-secondary">Secondary Button</button>
              <button className="btn btn-outline">Outline Button</button>
            </div>
          </div>

          {/* Cards Section */}
          <div className="demo-section">
            <h2>Cards</h2>
            <div className="card hover-lift">
              <h3 className="card-title">Card Title</h3>
              <p className="card-text">
                This card demonstrates the beautiful theme colors with proper contrast 
                and elegant hover effects.
              </p>
              <button className="btn btn-primary">Learn More</button>
            </div>
          </div>

          {/* Forms Section */}
          <div className="demo-section">
            <h2>Form Elements</h2>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                className="form-control" 
                placeholder="Enter your email"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea 
                className="form-control" 
                rows="3" 
                placeholder="Your message here..."
              />
            </div>
          </div>

          {/* Alerts Section */}
          <div className="demo-section">
            <h2>Status Messages</h2>
            <div className="alert alert-success">Success message with harmonized colors</div>
            <div className="alert alert-warning">Warning message</div>
            <div className="alert alert-error">Error message</div>
            <div className="alert alert-info">Info message</div>
          </div>
        </div>

        {/* Gradient Text Example */}
        <div className="demo-hero">
          <h1 className="gradient-text">BEAUTIFUL GRADIENT TEXT</h1>
          <p>Showcasing the elegant brown gradient effect</p>
        </div>
      </div>
    </div>
  );
};

export default ThemeDemo; 