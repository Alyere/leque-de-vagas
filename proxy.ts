import { auth } from "./auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  if (!req.auth && req.nextUrl.pathname.startsWith("/painel")) {
    return NextResponse.redirect(new URL("/entrar", req.url));
  }
});

export const config = { matcher: ["/painel/:path*"] };
