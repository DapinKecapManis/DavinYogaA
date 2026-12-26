import { NextRequest, NextResponse } from "next/server";
import { siteUrl } from "./lib/site";

export function middleware(request: NextRequest) {
  if (request.nextUrl.hostname.toLowerCase().endsWith(".vercel.app")) {
    const canonicalUrl = new URL(
      request.nextUrl.pathname + request.nextUrl.search,
      siteUrl,
    );
    return NextResponse.redirect(canonicalUrl, 308);
  }

  return NextResponse.next();
}
