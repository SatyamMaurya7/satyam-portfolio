
"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLogout() {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();

    await supabase.auth.signOut();

    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      style={{
        marginTop: 30,
        padding: "12px 22px",
        border: "none",
        borderRadius: 8,
        background: "#35c9f5",
        color: "#080a10",
        cursor: "pointer",
        fontWeight: 700,
      }}
    >
      Sign Out
    </button>
  );
}
