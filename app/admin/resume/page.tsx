
import { redirect } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ResumeManager from "./ResumeManager";

export const instant = false;

export default async function ResumePage() {
  await connection();

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  const email = data?.claims?.email;

  if (
    error ||
    typeof email !== "string" ||
    !process.env.ADMIN_EMAIL ||
    email.toLowerCase() !== process.env.ADMIN_EMAIL.toLowerCase()
  ) {
    redirect("/admin/login");
  }

  return (
    <main className="resume-admin-page">
      <Link href="/admin" className="resume-back-link">
        ← Back to Dashboard
      </Link>

      <h1>Resume Manager</h1>
      <p className="resume-intro">
        Upload and manage the resume displayed on your public portfolio.
      </p>

      <ResumeManager />
    </main>
  );
}
