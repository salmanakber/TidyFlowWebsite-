import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SUPPORTED_LANGS = new Set([
  "en",
  "pt",
  "es",
  "ar",
  "cn",
  "fr",
  "de",
  "pl",
  "no",
  "sv",
  "it",
]);

/**
 * Persist UI language from ?lang= onto the request header + cookie.
 * These variants are for the interface only — metadata noindexes them and
 * canonicalizes to the clean English URL. English stays on the clean path.
 */
export function middleware(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const lang = searchParams.get("lang");

  if (!lang || !SUPPORTED_LANGS.has(lang)) {
    return NextResponse.next();
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-tidyflow-lang", lang);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.cookies.set("tidyflow_language", lang, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
