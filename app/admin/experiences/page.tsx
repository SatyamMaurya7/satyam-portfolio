
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import ExperiencesManager from "./ExperiencesManager";

export const instant = false;

export default async function ExperiencesPage() {
  await connection();

  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/admin/login");
  }

  const email = data.claims.email;

  if (
    typeof email !== "string" ||
    email.toLowerCase() !== process.env.ADMIN_EMAIL?.toLowerCase()
  ) {
    redirect("/admin/login");
  }

  return <ExperiencesManager />;
}
