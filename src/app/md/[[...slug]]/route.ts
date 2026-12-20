import { MD_NOT_FOUND, MD_PAGES } from "@/lib/md-content";

export async function GET(_req: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  const body = MD_PAGES[`/${slug?.join("/") ?? ""}`];

  return new Response(body ?? MD_NOT_FOUND, {
    status: body ? 200 : 404,
    headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" },
  });
}
