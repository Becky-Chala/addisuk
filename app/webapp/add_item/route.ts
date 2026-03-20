import fs from "node:fs"
import path from "node:path"

// Serves the existing root-level `add_item.html` at `/webapp/add_item` on Vercel.
export const runtime = "nodejs"

export async function GET() {
  const htmlPath = path.join(process.cwd(), "add_item.html")
  const html = fs.readFileSync(htmlPath, "utf8")

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store"
    }
  })
}

