import { NextResponse } from "next/server";
import { exaClient } from "@/utils/clients";
import { SearchResults } from "@/utils/sharedTypes";

export async function POST(request: Request) {
  try {
    const { question } = await request.json();

    if (!question || typeof question !== "string") {
      return NextResponse.json(
        { error: "A valid technical question string is required." },
        { status: 400 }
      );
    }

    // Explicit Developer Ecosystem Domain Whitelist
    const developerEcosystems = [
      "github.com",
      "docs.github.com",
      "stackoverflow.com",
      "developer.mozilla.org", // MDN Web Docs
      "dev.to",
      "npmjs.com",
      "pypi.org",
      "hashnode.dev",
      "medium.com/engineering"
    ];

    // Query Exa AI with explicit architectural filters
    const response = await exaClient.searchAndContents(question, {
      numResults: 6,
      type: "auto",  // Seamless switching between keyword and dense neural embeddings
      includeDomains: developerEcosystems, // Hard lock the search parameters to our vertical platform space at the top level
      highlights: true // Extract exact matching technical sentences 
    });

    // CRITICAL FIX: Explicitly cast 'result' as 'any' to safely bridge older Exa SDK definitions
    const results: SearchResults[] = response.results.map((result: any) => ({
      title: result.title || "Technical Reference",
      url: result.url,
      // Provide a clean fallback tree: Check structural highlights array first -> fallback to full text content
      content: result.highlights && result.highlights.length > 0 
        ? result.highlights.join("\n") 
        : (result.text || "")
    }));

    return NextResponse.json(results);
  } catch (error) {
    console.error("Critical error in DevSeek getSources route:", error);
    const message = error instanceof Error ? error.message : "Failed to fetch technical source context from Exa engine.";
    return NextResponse.json(
      { error: `Exa source fetch failed: ${message}` },
      { status: 500 }
    );
  }
}