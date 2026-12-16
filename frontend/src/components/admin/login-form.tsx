"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { adminApi, AdminApiError, call } from "@/lib/admin/api";

/** Only same-site admin paths may be used as the post-login destination (no open redirect). */
export function safeNext(next: string | null): string {
  if (!next || !/^\/admin(\/[\w\-/?=&%.]*)?$/.test(next) || next.startsWith("//")) return "/admin";
  // No ".." (plain or percent-encoded): it would climb out of /admin once the browser normalises the path.
  return /(^|\/)(\.|%2e){2}(\/|$)/i.test(next) ? "/admin" : next;
}

export function LoginForm() {
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totp, setTotp] = useState("");
  const [needCode, setNeedCode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    setError(null);
    try {
      await call(adminApi().POST("/v1/auth/login", { body: { email, password, ...(needCode ? { totp } : {}) } }));
      const me = await call(adminApi().GET("/v1/auth/me"));
      const next = safeNext(params.get("next"));
      // Content editors have no "Today" page: send them to their first area.
      window.location.assign(next === "/admin" && !me.permissions.includes("reports:today") ? "/admin/content" : next);
    } catch (e) {
      if (e instanceof AdminApiError && e.failure.code === "TOTP_REQUIRED") {
        setNeedCode(true);
        setError(needCode ? e.message : null);
      } else {
        setError(e instanceof AdminApiError ? e.message : "No connection. Check the internet and try again.");
      }
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!busy) void submit();
      }}
      className="border-line bg-surface flex w-full max-w-md flex-col gap-6 border p-10 sm:p-12"
      noValidate
    >
      <div>
        <p className="font-display text-fg text-h2 leading-none font-light">Yolmo</p>
        <h1 className="eyebrow text-subtle mt-3">Staff sign-in</h1>
      </div>
      {!needCode ? (
        <>
          <Field label="Email" required>
            {(p) => (
              <Input
                {...p}
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
            )}
          </Field>
          <Field label="Password" required>
            {(p) => (
              <Input
                {...p}
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
              />
            )}
          </Field>
        </>
      ) : (
        <Field
          label="6-digit code from your authenticator app"
          required
          hint="Open Google Authenticator, Authy or similar."
        >
          {(p) => (
            <Input
              {...p}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={totp}
              onChange={(e) => {
                setTotp(e.target.value.replace(/\D/g, ""));
              }}
            />
          )}
        </Field>
      )}
      {error && (
        <p role="alert" className="text-danger text-sm">
          {error}
        </p>
      )}
      <Button type="submit" variant="solid" loading={busy} disabled={busy}>
        {needCode ? "Verify and sign in" : "Sign in"}
      </Button>
    </form>
  );
}
