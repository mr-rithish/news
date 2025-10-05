import React, { useEffect, useRef } from "react";

export default function TwitterEmbed({ embedCode }) {
  const embedRef = useRef(null);

  useEffect(() => {
    if (embedCode && embedRef.current) {
      // Clear previous content
      embedRef.current.innerHTML = '';

      // Insert the embed code directly
      embedRef.current.innerHTML = embedCode;

      // Load Twitter widgets script if not already loaded
      if (!window.twttr) {
        const script = document.createElement('script');
        script.src = 'https://platform.twitter.com/widgets.js';
        script.async = true;
        script.charset = 'utf-8';
        document.head.appendChild(script);
      } else {
        // Script already loaded, reinitialize widgets
        if (window.twttr && window.twttr.widgets) {
          window.twttr.widgets.load();
        }
      }
    }
  }, [embedCode]);

  if (!embedCode) return null;

  return (
    <div className="my-6 flex justify-center">
      <div 
        ref={embedRef}
        className="w-full max-w-2xl"
        style={{ minHeight: '200px' }}
      />
    </div>
  );
}
