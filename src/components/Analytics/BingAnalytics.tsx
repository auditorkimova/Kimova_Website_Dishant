// src/components/Analytics/BingAnalytics.tsx
"use client";

import Script from "next/script";

export const BingAnalytics = () => {
    const BING_TAG_ID = process.env.NEXT_PUBLIC_BING_TAG_ID;

    if (!BING_TAG_ID) {
        return null;
    }

    return (
        <Script
            id="bing-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
                __html: `
          (function(w,d,t,r,u){var f,n,i;w[u]=w[u]||[],f=function(){var o={ti:"${BING_TAG_ID}"};o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad")},n=d.createElement(t),n.src=r,n.async=1,n.onload=n.onreadystatechange=function(){var s=this.readyState;s&&s!=="loaded"&&s!=="complete"||(f(),n.onload=n.onreadystatechange=null)},i=d.getElementsByTagName(t)[0],i.parentNode.insertBefore(n,i)})(window,document,"script","//bat.bing.com/bat.js","uetq");
        `,
            }}
        />
    );
};
