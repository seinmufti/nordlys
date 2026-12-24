/**
 * Slug → deployment URL for next.config rewrites.
 * Keep href values in sync with projects.ts; safe to import here (no image imports).
 */
export type HostedRoute = {
  /** URL path under nordlyssolutions.com; may include slashes, e.g. catalogueplus/aksesuaratali */
  slug: string;
  href: string;
};

export const hostedRoutes: HostedRoute[] = [
  { slug: "jardCAD", href: "https://jard-plum.vercel.app/jardCAD/" },
  { slug: "jardSORT", href: "https://jardsort.vercel.app/" },
  { slug: "ActualTennis", href: "https://actualtennis.vercel.app" },
  // Vite base is lowercase; HTML requests /actualtennis/assets/...
  { slug: "actualtennis", href: "https://actualtennis.vercel.app/actualtennis/" },
  { slug: "wasl", href: "https://wasl-pi.vercel.app/wasl/" },
  { slug: "drkani", href: "https://drkani-seven.vercel.app/drkani/" },
  { slug: "drniveen", href: "https://drniveensalayi.vercel.app/" },
  { slug: "baitalwakalat", href: "https://baitalwakalat.vercel.app/" },
  {
    slug: "catalogueplus/aksesuaratali",
    href: "https://catalogueplus.vercel.app/aksesuaratali/",
  },
  { slug: "catalogueplus", href: "https://catalogueplus.vercel.app/" },
  { slug: "reraw", href: "https://reraw.vercel.app/" },
  { slug: "pr-logger", href: "https://pr-logger-railway.vercel.app/" },
  // Vite base is /wuza/; the Wuza deployment maps /wuza/* to its root.
  { slug: "wuza", href: "https://wuza-delta.vercel.app/wuza/" },
  // The HireMe demo is a separate deployment with basePath /hireme/demo; it must come before "hireme".
  { slug: "hireme/demo", href: "https://hireme-demo.vercel.app/hireme/demo/" },
  // Next.js basePath is /hireme, so its pages and /hireme/_next assets all live under the slug.
  { slug: "hireme", href: "https://hireme-pink.vercel.app/hireme/" },
  // Expo web export with baseUrl /rentobile; the Rentobile deployment maps /rentobile/* to its files.
  { slug: "rentobile", href: "https://rentobile.vercel.app/rentobile/" },
  // The UK demo is a separate deployment with basePath /uk/demo; it must come before "uk".
  { slug: "uk/demo", href: "https://nordlys-uk-demo.vercel.app/uk/demo/" },
  // Next.js basePath is /uk (the UK accounting app), so its pages and /uk/_next assets live under the slug.
  { slug: "uk", href: "https://uk-sable.vercel.app/uk/" },
  // Next.js basePath is /stroll, so its pages and /stroll/_next assets live under the slug.
  { slug: "stroll", href: "https://eden-cyan.vercel.app/stroll/" },
  // Stroll was called Eden at first. Its deployment redirects /eden to /stroll.
  { slug: "eden", href: "https://eden-cyan.vercel.app/eden/" },
];
