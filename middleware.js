const TARGETS = [
  "https://5kmwkoym8ts0p.space.mcode.io/",
  "https://fmstar.pages.dev/",
  "https://fmstar1004.github.io/fmstar/",
  "https://fmstar-04a262.gitlab.io/",
  "https://fmstar1004.web.app",
  "https://fmstar.vercel.app/",
  "https://original-webpage-deploy.lovable.app/",
  "https://relaxed-taffy-92503f.netlify.app/",
  "https://maze-gallon-bv2i4.ship.place/",
  "https://fm-star.bolt.host/"
];

export default function middleware() {
  const target = TARGETS[Math.floor(Math.random() * TARGETS.length)];
  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      Pragma: "no-cache",
      Expires: "0"
    }
  });
}

export const config = { matcher: "/:path*" };
