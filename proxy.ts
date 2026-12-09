import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["es", "en"] as const;
const defaultLocale = "es";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Si la ruta ya tiene un locale (/es, /en), continuar normalmente
  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (pathnameHasLocale) return;

  // Detectar idioma del navegador (Accept-Language), por defecto español
  const accept = request.headers.get("accept-language") ?? "";
  const preferred = accept
    .split(",")[0]
    ?.split("-")[0]
    ?.trim()
    .toLowerCase();
  const locale = locales.includes(preferred as (typeof locales)[number])
    ? preferred
    : defaultLocale;

  // Redirigir / → /es o /en
  return NextResponse.redirect(new URL(`/${locale}${pathname}`, request.url));
}

export const config = {
  // Excluir archivos estáticos (_next, favicon, imágenes, PDF, etc.)
  matcher: ["/((?!_next|.*\\..*).*)"],
};
