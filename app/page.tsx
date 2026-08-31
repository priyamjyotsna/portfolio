'use client';

import { useState } from 'react';
import Script from 'next/script';
import { HOME_STYLE, HOME_BODY, HOME_SCRIPT } from './home-content';

export default function HomePage() {
  const [threeLoaded, setThreeLoaded] = useState(false);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: HOME_STYLE }} />
      <div dangerouslySetInnerHTML={{ __html: HOME_BODY }} />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
        strategy="afterInteractive"
        onLoad={() => setThreeLoaded(true)}
        onError={() => setThreeLoaded(true)}
      />
      {threeLoaded && (
        <Script id="home-scene-script" strategy="afterInteractive">
          {HOME_SCRIPT}
        </Script>
      )}
    </>
  );
}
