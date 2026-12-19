import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";

const handleI18n = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  if (host.startsWith("www.eventpartner.io")) {
    const url = request.nextUrl.clone();
    url.host = "eventpartner.io";
    url.protocol = "https";
    return NextResponse.redirect(url, 301);
  }

  // Hidden digital business-card page (QR codes for Cvent CONNECT London).
  // Served from public/connect.html, outside the /en and /sv locale routing.
  const { pathname } = request.nextUrl;
  if (pathname === "/connect" || pathname === "/connect/") {
    const url = request.nextUrl.clone();
    url.pathname = "/connect.html";
    return NextResponse.rewrite(url);
  }

  // Hidden quote-request page (Cvent package quote form, noindex).
  // Served from public/requestaquote.html, outside the /en and /sv locale routing.
  if (pathname === "/requestaquote" || pathname === "/requestaquote/") {
    const url = request.nextUrl.clone();
    url.pathname = "/requestaquote.html";
    return NextResponse.rewrite(url);
  }

  // Venues pages (Cvent marketing packages for venues). One pre-rendered file per
  // language, built by scripts/build-venues-pages.mjs from public/venues.html.
  const venuesMatch = pathname.match(/^\/(sv|en|no|da)\/venues\/?$/);
  if (venuesMatch) {
    const url = request.nextUrl.clone();
    url.pathname = `/venues-${venuesMatch[1]}.html`;
    return NextResponse.rewrite(url);
  }
  // Old address /venues (also used in campaign links as /venues?lang=da):
  // send the visitor to the page in their language. Swedish is the default.
  if (pathname === "/venues" || pathname === "/venues/") {
    const valid = ["sv", "en", "no", "da"];
    const asked = request.nextUrl.searchParams.get("lang") || "";
    const first = (request.headers.get("accept-language") || "").split(",")[0].trim().toLowerCase().split("-")[0];
    const fromBrowser = ({ sv: "sv", nb: "no", nn: "no", no: "no", da: "da", en: "en" } as Record<string, string>)[first];
    const lang = valid.includes(asked) ? asked : fromBrowser || "sv";
    const url = request.nextUrl.clone();
    url.pathname = `/${lang}/venues`;
    url.searchParams.delete("lang");
    return NextResponse.redirect(url, 307);
  }

  return handleI18n(request);
}

export const config = {
  // Match all pathnames except:
  // - API routes (/api/...)
  // - Next.js internals (_next/...)
  // - Sanity Studio (/studio/...)
  // - Static files (favicon, images, etc.)
  matcher: [
    "/",
    "/(en|sv)/:path*",
    "/((?!api|_next|studio|_vercel|favicon\\.ico|.*\\..*).*)",
  ],
};
