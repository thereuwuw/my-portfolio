import { NextResponse, type NextRequest } from "next/server";
import { getProject } from "@/data/projects";

export const config = { matcher: "/projects/:slug" };

/**
 * With Cache Components, `notFound()` in a dynamic page streams after a 200
 * status. Rewriting unknown slugs to an unmatched path returns a real 404.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (!getProject(slug)) {
    return NextResponse.rewrite(new URL("/not-found", request.url));
  }
}
