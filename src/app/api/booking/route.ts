import { NextResponse } from "next/server";
import { z } from "zod";

import { bookingSchema } from "@/lib/validations/booking";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: z.treeifyError(parsed.error) },
      { status: 400 }
    );
  }

  await new Promise((resolve) => setTimeout(resolve, 1100));

  const confirmationCode = `ZET-${Date.now().toString(36).toUpperCase()}`;

  return NextResponse.json({
    success: true,
    confirmationCode,
    message: "Reservation received. Our team will confirm shortly.",
    data: parsed.data,
  });
}
