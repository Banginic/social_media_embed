import { NextRequest, NextResponse } from "next/server";
import { db } from "@/drizzle/index";
import { youtubeTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const videoId = searchParams.get("vidoe_id");
  try {
    if (!videoId) {
      return NextResponse.json(
        {
          success: false,
          error: "Please Provide Video ID",
          data: [],
        },
        { status: 400 }
      );
    }
    const youtubeVideo = await db
      .select()
      .from(youtubeTable)
      .where(eq(youtubeTable.videoId, videoId))
      .limit(1);

    if (youtubeVideo.length === 0) {
      return NextResponse.json({
        success: true,
        error: "No YouTube Video Available with this ID",
        data: [],
      });
    }

    return NextResponse.json({
      success: true,
      error: "Success",
      data: youtubeVideo,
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
