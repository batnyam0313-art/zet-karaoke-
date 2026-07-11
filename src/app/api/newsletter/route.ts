import { NextResponse } from "next/server";
import { z } from "zod";

import { newsletterSchema } from "@/lib/validations/booking";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: z.treeifyError(parsed.error) },
      { status: 400 }
    );
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  return NextResponse.json({ success: true, message: "Subscribed" });
}
