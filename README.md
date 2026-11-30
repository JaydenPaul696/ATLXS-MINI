# ATLXS MINI

A mobile-first, installable static portal to the original ATLXS service.

## Included
- Responsive dark interface with ATLXS MINI branding
- SVG favicon and Android app icons
- PWA manifest and service worker for offline access to the portal shell
- Branded initial loading screen
- Install button on browsers that support the install prompt

## Deploy on Vercel
1. Upload the complete contents of this folder to the root of a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the framework preset as **Other**. No build command is required.
4. Deploy.

Use HTTPS (Vercel provides it) for service workers and PWA installation.

The original service opens in a new tab on its own domain. This portal does not collect, proxy, or process information entered on the original service. The service worker only caches this portal's own static files.

## Install on Android
Open the deployed site in Chrome. If the browser offers installation, use the **Install app** button or Chrome's menu → **Install app / Add to Home screen**. Browser support and wording can vary.
