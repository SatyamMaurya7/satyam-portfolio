
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  LayoutDashboard,
  Code2,
  FolderKanban,
  FileText,
  BriefcaseBusiness,
  GraduationCap,
  UserRound,
  ExternalLink,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import AdminLogout from "./logout";

export const instant = false;

const managementModules = [
  {
    title: "Skills",
    description: "Add, update, organize and hide your technical skills.",
    icon: Code2,
    status: "Coming next",
  },
  {
    title: "Projects",
    description: "Manage project descriptions, technologies and links.",
    icon: FolderKanban,
    status: "Coming next",
  },
  {
    title: "Resume",
    description: "Upload a new PDF and replace your existing resume.",
    icon: FileText,
    status: "Coming next",
  },
  {
    title: "Experience",
    description: "Update internships and professional experience.",
    icon: BriefcaseBusiness,
    status: "Available",
  },
  {
    title: "Education",
    description: "Manage your degree and education details.",
    icon: GraduationCap,
    status: "Coming next",
  },
  {
    title: "Profile",
    description: "Edit your name, introduction and contact information.",
    icon: UserRound,
    status: "Coming next",
  },
];

export default async function AdminDashboard() {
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
    <main className="admin-dashboard">
      <aside className="admin-sidebar">
        <Link href="/admin" className="admin-brand">
          <span>SM</span>
          <div>
            <strong>Satyam Maurya</strong>
            <small>PORTFOLIO ADMIN</small>
          </div>
        </Link>

        <div className="admin-sidebar-label">WORKSPACE</div>

        <Link href="/admin" className="admin-nav-item active">
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

        <div className="admin-sidebar-label">MANAGEMENT</div>

        {managementModules.map((item) => {
          const Icon = item.icon;

          const routes: Record<string, string> = {
            Skills: "/admin/skills",
            Projects: "/admin/projects",
            Resume: "/admin/resume",
            Experience: "/admin/experiences",
          };

          const href = routes[item.title];

          if (href) {
            return (
              <Link href={href} className="admin-nav-item" key={item.title}>
                <Icon size={18} />
                {item.title}
              </Link>
            );
          }

          return (
            <div className="admin-nav-item disabled" key={item.title}>
              <Icon size={18} />
              {item.title}
            </div>
          );
        })}

        <div className="admin-sidebar-bottom">
          <div className="admin-secure-note">
            <ShieldCheck size={19} />
            <div>
              <strong>Secure area</strong>
              <small>Admin access only</small>
            </div>
          </div>
          <AdminLogout />
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="admin-breadcrumb">WORKSPACE / OVERVIEW</span>
            <h1>Dashboard</h1>
          </div>

          <Link href="/" target="_blank" className="admin-view-site">
            View portfolio <ExternalLink size={16} />
          </Link>
        </header>

        <div className="admin-welcome">
          <div>
            <span className="admin-eyebrow">YOUR CONTROL CENTER</span>
            <h2>Welcome back!</h2>
            <p>
              Manage your portfolio content from one place.
              Your changes will be connected to your public website.
            </p>
            <small>Signed in as {email}</small>
          </div>

          <div className="admin-welcome-icon">
            <LayoutDashboard size={42} />
          </div>
        </div>

        <div className="admin-section-heading">
          <div>
            <h2>Content Management</h2>
            <p>Choose what you want to manage.</p>
          </div>
        </div>

        <div className="admin-management-grid">
          <Link href="/admin/skills" className="admin-management-card">
            <span>⚡</span>
            <h3>Manage Skills</h3>
            <p>Add, edit, hide or delete your skills.</p>
            <strong>Open Skills Manager →</strong>
          </Link>

          <Link href="/admin/projects" className="admin-management-card">
            <span>🚀</span>
            <h3>Manage Projects</h3>
            <p>Add, edit, organize or hide your projects.</p>
            <strong>Open Projects Manager →</strong>
          </Link>

          <Link href="/admin/resume" className="admin-management-card">
            <span>📄</span>
            <h3>Manage Resume</h3>
            <p>Update your portfolio resume PDF.</p>
            <strong>Coming next →</strong>
          </Link>

          <Link href="/admin/experiences" className="admin-management-card">
            <span>💼</span>
            <h3>Manage Experience</h3>
            <p>Add, edit and update your internships and work experience.</p>
            <strong>Open Experience Manager →</strong>
          </Link>
        </div>

        <div className="admin-module-grid">
          {managementModules.map((item) => {
            const Icon = item.icon;

            return (
              <article className="admin-module-card" key={item.title}>
                <div className="admin-module-top">
                  <div className="admin-module-icon">
                    <Icon size={22} />
                  </div>
                  <span className="admin-module-status">{item.status}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="admin-module-footer">
                  <span>Setup pending</span>
                  <ArrowUpRight size={17} />
                </div>
              </article>
            );
          })}
        </div>

        <footer className="admin-footer">
          <span>© 2026 Satyam Maurya</span>
          <span>Portfolio Management System</span>
        </footer>
      </section>
    </main>
  );
}
