'use client';
import { useState, useEffect } from 'react';

export default function NoSSRWrapper({ children, fallback = null }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return fallback;
  }

  return <>{children}</>;
}

// Higher-order component version
export function withNoSSR(Component, fallback = null) {
  function NoSSRComponent(props) {
    return (
      <NoSSRWrapper fallback={fallback}>
        <Component {...props} />
      </NoSSRWrapper>
    );
  }
  
  NoSSRComponent.displayName = `withNoSSR(${Component.displayName || Component.name})`;
  return NoSSRComponent;
} 