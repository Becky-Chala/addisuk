import fs from "node:fs"
import path from "node:path"

// Serves the existing root-level `index.html` at `/webapp` on Vercel.
export const runtime = "nodejs"

export async function GET() {
  const htmlPath = path.join(process.cwd(), "index.html")
  const html = fs.readFileSync(htmlPath, "utf8")

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      // Helps prevent older proxies from caching aggressively.
      "Cache-Control": "no-store"
    }
  })
}

