# WhatsApp & Social Share Preview Verification Guide

## 1. Test with Meta / Facebook Sharing Debugger
1. Open the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).
2. Paste the live URL: `https://harish-nishanthini-reception.netlify.app/`
3. Click **Debug**.
4. Review the extracted Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`) and preview thumbnail.
5. Whenever metadata or `og-preview.jpg` is updated, click **Scrape Again** to refresh Meta's cached preview.

## 2. Check Other Meta Tag Validators
- Test `https://harish-nishanthini-reception.netlify.app/` in an Open Graph / Twitter Card validator (e.g. `opengraph.xyz` or `metatags.io`) to confirm `1200x630` image rendering and no relative URLs.

## 3. Force WhatsApp to Refresh a Cached Preview
- WhatsApp aggressively caches link previews per exact URL string.
- To test an updated preview or force a fresh fetch, send the link with a changed query string, for example:
  `https://harish-nishanthini-reception.netlify.app/?v=2`
