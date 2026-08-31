'use client';

import Script from 'next/script';
import { HOME_STYLE, HOME_BODY, HOME_SCRIPT } from './home-content';

export default function HomePage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: HOME_STYLE }} />
      <div dangerouslySetInnerHTML={{ __html: HOME_BODY }} />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
        strategy="afterInteractive"
      />
      <Script id="home-scene-script" strategy="afterInteractive">
        {HOME_SCRIPT}
      </Script>
    </>
  );
}
