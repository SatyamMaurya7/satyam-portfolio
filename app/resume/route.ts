
import { NextResponse } from "next/server";

export function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!supabaseUrl) {
    return new Response("Supabase URL is not configured.", {
      status: 500,
    });
  }

  const resumeUrl =
    `${supabaseUrl.replace(/\/$/, "")}` +
    "/storage/v1/object/public/portfolio-resumes/resume/current.pdf";

  return NextResponse.redirect(resumeUrl, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
