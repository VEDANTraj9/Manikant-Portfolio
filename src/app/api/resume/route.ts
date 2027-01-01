import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

const FILE_NAME = "Manikant_Kumar_CV.pdf";

export async function GET(request: Request) {
  const download = new URL(request.url).searchParams.get("download") === "1";
  try {
    const file = await readFile(path.join(process.cwd(), "public", FILE_NAME));
    return new NextResponse(new Uint8Array(file), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${FILE_NAME}"`,
        "Cache-Control": "public, max-age=3600, must-revalidate",
      },
    });
  } catch {
    return new NextResponse("Resume not found", { status: 404 });
  }
}
