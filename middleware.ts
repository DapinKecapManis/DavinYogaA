import { NextRequest, NextResponse } from "next/server";
import { siteUrl } from "./lib/site";

export function middleware(request: NextRequest) {
  const hostname = request.nextUrl.hostname.toLowerCase();

  if (hostname === "www.davinyoga.my.id") {
    const canonicalUrl = new URL(
      request.nextUrl.pathname + request.nextUrl.search,
      siteUrl,
    );
    return NextResponse.redirect(canonicalUrl, 308);
  }

  return NextResponse.next();
}
