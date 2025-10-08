import { NextRequest, NextResponse } from "next/server";
import { db } from "@/drizzle/index";
import { youtubeTable } from "@/drizzle/schema";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const limitParam = searchParams.get("limit");
  try {
    const limit = limitParam ? parseInt(limitParam, 10) : 20;
    const youtubeVideos = await db.select().from(youtubeTable).limit(limit);

    if (youtubeVideos.length === 0) {
      return NextResponse.json({
        success: true,
        error: "No YouTube Videos Available",
        data: [],
      });
    }

    return NextResponse.json({
      success: true,
      error: "Success",
      data: youtubeVideos,
    });
  } catch (ex: unknown) {
    if (ex instanceof Error) {
      return NextResponse.json(
        { success: false, error: ex.message, data: [] },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { success: false, error: "Error fetching Youtube Videos", data: [] },
      { status: 500 }
    );
  }
}
