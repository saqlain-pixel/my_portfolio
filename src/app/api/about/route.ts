import { NextRequest, NextResponse } from "next/server";
import { AboutPayload, validateAboutPayload } from "@/lib/models/about";
import { readAbout, writeAbout } from "@/lib/db/about-store";

export async function GET() {
  try {
    const about = await readAbout();

    if (!about) {
      return NextResponse.json(
        {
          id: "about_page",
          company_name: "",
          description: "",
          mission: "",
          vision: "",
          image_url: "",
          updated_at: null,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(about, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch about data", details: String(error) }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const payload = (await request.json()) as Partial<AboutPayload>;
    const validation = validateAboutPayload(payload);

    if (!validation.valid) {
      return NextResponse.json({ error: "All fields are required", missing_fields: validation.missing }, { status: 400 });
    }

    const doc = await writeAbout({
      company_name: payload.company_name!.trim(),
      description: payload.description!.trim(),
      mission: payload.mission!.trim(),
      vision: payload.vision!.trim(),
      image_url: payload.image_url!.trim(),
    });

    return NextResponse.json(doc, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update about data", details: String(error) }, { status: 500 });
  }
}
