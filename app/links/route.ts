import { NextResponse, type NextRequest } from "next/server";
import { hasLocale, LANG_COOKIE } from "@/lib/site";

// Keep the bio URL usable even when the storefront proxy is bypassed.
export function GET(request: NextRequest) {
  const url = request.nextUrl.clone();
  const preferred = [url.searchParams.get("lang"), request.cookies.get(LANG_COOKIE)?.value]
    .find(value => value && hasLocale(value));
  const browser = request.headers.get("accept-language")?.match(/(?:^|,\s*)(ar|en)\b/i)?.[1].toLowerCase();
  url.pathname = `/${preferred || browser || "ar"}/links`;
  url.searchParams.delete("lang");
  return NextResponse.redirect(url, { headers: { "Cache-Control": "private, no-store" } });
}
