import { NextRequest, NextResponse } from "next/server";
import { getMenu } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const menu = getMenu(slug);

  if (!menu) {
    return NextResponse.json({ error: "Menu not found." }, { status: 404 });
  }

  return NextResponse.json(menu);
}
