
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { LockKeyhole, Mail, ArrowRight } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        setError("Invalid email or password. Please try again.");
        return;
      }

      // Verify the authenticated account against the configured admin email.
      const { data: { user }, error: userError } =
        await supabase.auth.getUser();

      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

      if (
        userError ||
        !user?.email ||
        !adminEmail ||
        user.email.toLowerCase() !== adminEmail.toLowerCase()
      ) {
        await supabase.auth.signOut();
        setError("This account is not authorized to access the admin dashboard.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-logo">S<span>.</span>M</div>

        <div className="admin-login-heading">
          <span className="admin-login-label">PRIVATE ACCESS</span>
          <h1>Welcome Back</h1>
          <p>Sign in to manage your portfolio.</p>
        </div>

        <form onSubmit={handleLogin}>
          <label htmlFor="admin-email">Email Address</label>
          <div className="admin-input-wrap">
            <Mail size={18} />
            <input
              id="admin-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <label htmlFor="admin-password">Password</label>
          <div className="admin-input-wrap">
            <LockKeyhole size={18} />
            <input
              id="admin-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <p className="admin-login-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In to Dashboard"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <a href="/" className="admin-back-link">
          ← Back to Portfolio
        </a>
      </div>
    </main>
  );
}
