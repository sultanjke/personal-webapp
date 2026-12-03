import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

// English (the default language) has no prefix in the URL: "/" shows what app/[locale] renders for "en".
// Paths that already start with a language ("/ru", "/kk", "/en") pass through unchanged; "/en" itself
// declares "/" as its canonical URL, so search engines don't index it twice.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLocale(pathname.split("/")[1])) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // pages only: skip Next's internals and files (anything with a dot: robots.txt, sitemap.xml, images, fonts)
  matcher: ["/((?!_next|_vercel|.*\\..*).*)"],
};
