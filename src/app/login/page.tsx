"use client";

import { FormEvent, useMemo, useState } from "react";
import { Crown, LockKeyhole } from "lucide-react";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const nextPath = useMemo(() => {
    if (typeof window === "undefined") {
      return "/";
    }

    const next = new URLSearchParams(window.location.search).get("next");
    return next?.startsWith("/") ? next : "/";
  }, []);

  async function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!password.trim()) {
      setError("Enter the password.");
      return;
    }

    setSaving(true);
    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? "Incorrect password.");
      }

      window.location.assign(nextPath);
    } catch (unlockError) {
      setError(unlockError instanceof Error ? unlockError.message : "Unable to unlock.");
      setSaving(false);
    }
  }

  return (
    <main className="visit-lock-page">
      <form className="visit-lock-card" onSubmit={unlock}>
        <div className="lock-brand">
          <Crown size={28} />
          <strong>Cherolee Portal</strong>
        </div>
        <h1>Password required</h1>
        <p>Enter the visit password to open the sales and inventory dashboard.</p>
        <label>
          Password
          <input
            autoFocus
            autoComplete="current-password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Today2020"
            type="password"
            value={password}
          />
        </label>
        {error ? <small>{error}</small> : null}
        <button className="export-button" disabled={saving} type="submit">
          <LockKeyhole size={16} />
          {saving ? "Unlocking..." : "Unlock"}
        </button>
      </form>
    </main>
  );
}
