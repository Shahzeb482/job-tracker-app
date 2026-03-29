import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId || typeof userId !== "string") {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const jobs = await prisma.job.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      ok: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error("[api/jobs] GET failed:", error);

    return NextResponse.json(
      {
        ok: false,
        message: "Unable to load jobs right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
