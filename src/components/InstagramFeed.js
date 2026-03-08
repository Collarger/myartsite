"use client";
import Script from "next/script";

export default function InstagramFeed() {
  return (
    <div className="w-full">
      <Script
        src="https://w.behold.so/widget.js"
        type="module"
        strategy="lazyOnload"
      />
      {/*
        Replace YOUR_BEHOLD_FEED_ID below with the Feed ID from your Behold dashboard.
        You can find it at behold.so after connecting your Instagram account.
      */}
      <div
        dangerouslySetInnerHTML={{
          __html: `<behold-widget feed-id="GKRaEwK7PnEM0zoedXhT" posts="9"></behold-widget>`,
        }}
      />
    </div>
  );
}
