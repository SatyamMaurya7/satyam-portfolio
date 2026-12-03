
import { redirect } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ProjectsManager from "./ProjectsManager";

export const instant = false;

export default async function ProjectsPage() {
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
    <main className="projects-admin-page">
      <header className="projects-admin-header">
        <div>
          <Link href="/admin" className="projects-back-link">
            ← Back to Dashboard
          </Link>
          <h1>Manage Projects</h1>
          <p>
            Add, edit, organize and publish your portfolio projects.
          </p>
        </div>
      </header>

      <ProjectsManager />
    </main>
  );
}
