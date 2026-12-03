
import { redirect } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SkillsManager from "./SkillsManager";

export const instant = false;

export default async function SkillsPage() {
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
    <main className="skills-admin-page">
      <header className="skills-admin-header">
        <div>
          <Link href="/admin" className="skills-back-link">
            ← Back to Dashboard
          </Link>
          <h1>Manage Skills</h1>
          <p>Add, edit, organize and control the visibility of your skills.</p>
        </div>
      </header>

      <SkillsManager />
    </main>
  );
}
