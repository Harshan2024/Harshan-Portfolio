import { NextResponse } from "next/server";
import { getGitHubPortfolio } from "@/lib/github";

export const revalidate = 1800;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username") || process.env.NEXT_PUBLIC_GITHUB_USERNAME || "Harshan2024";

  try {
    const payload = await getGitHubPortfolio(username);

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400"
      }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "GitHub data could not be loaded.";

    return NextResponse.json({ message }, { status: 502 });
  }
}
