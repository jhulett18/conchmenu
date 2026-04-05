import { NextRequest, NextResponse } from "next/server";
import { createMenu } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { businessName, tagline, specials, colorTheme } = body;

    if (!businessName || typeof businessName !== "string" || !businessName.trim()) {
      return NextResponse.json({ error: "Business name is required." }, { status: 400 });
    }

    if (!Array.isArray(specials) || specials.length === 0) {
      return NextResponse.json({ error: "At least one special is required." }, { status: 400 });
    }

    const validSpecials = specials.filter(
      (s: { name?: string; price?: string }) =>
        s && typeof s.name === "string" && s.name.trim() && typeof s.price === "string" && s.price.trim()
    );

    if (validSpecials.length === 0) {
      return NextResponse.json({ error: "At least one special with name and price is required." }, { status: 400 });
    }

    const menu = createMenu({
      businessName: businessName.trim(),
      tagline: typeof tagline === "string" ? tagline.trim() : "",
      specials: validSpecials.map((s: { name: string; description?: string; price: string }) => ({
        name: s.name.trim(),
        description: typeof s.description === "string" ? s.description.trim() : "",
        price: s.price.trim(),
      })),
      colorTheme: typeof colorTheme === "string" ? colorTheme : "coral",
    });

    return NextResponse.json({ slug: menu.slug });
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}
