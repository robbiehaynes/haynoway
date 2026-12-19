/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages are served at their trailing-slash URL (e.g. /stable-stakes/privacy/);
  // the form without the slash redirects to it. Files such as /app-ads.txt are not affected.
  trailingSlash: true,
};

export default nextConfig;
