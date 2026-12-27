
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Database,
  User,
  KeyRound,
  Eye,
  EyeOff,
  Moon,
  Sun,
  ShieldCheck,
  Cloud,
  HardDrive,
  Terminal,
} from "lucide-react";

export default function LoginScreen() {
    // State for interactive elements
    const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);
  const [dark, setDark] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (username === "admin" && password === "password123") {
    router.push("/dashboard");
  } else {
    setMessage("Invalid username or password.");
  }
}

  return (
    <main
      className={`grid-bg relative flex min-h-screen items-center justify-center px-4 py-12 ${
        dark ? "dark-mode" : ""
      }`}
    >
      {/* Theme toggle */}
      <button
        onClick={() => setDark(!dark)}
        className="fixed right-5 top-5 rounded-xl border bg-white p-3 text-gray-700 shadow-sm"
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Login card */}
      <div className="w-full max-w-md">
        <div
          className={`rounded-2xl border p-8 shadow-xl ${
            dark
              ? "border-gray-700 bg-gray-900 text-white"
              : "border-gray-200 bg-white text-gray-900"
          }`}
        >
          {/* Brand */}
          <div className="mb-7 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg">
              <Database size={25} />
            </div>

            <h1 className="text-2xl font-bold">
              BuildVault
            </h1>

            <p className="mt-1 text-xs text-gray-500">
              EC200, EG800 & Tracker • S3 Build Repository
            </p>
          </div>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-3">

            <div className="mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2 text-[10px] font-semibold tracking-wider text-amber-600">
                <Terminal size={13} />
                DEV LOGIN (TEST PHASE)
              </span>

              <code className="rounded bg-gray-100 px-2 py-1 text-[10px] text-gray-600">
                Demo credentials
              </code>
            </div>

            {/* Username */}
            <div className="flex items-center gap-3 rounded-xl border border-gray-300 px-3 py-3">
              <User size={17} className="text-gray-500" />
<input
  type="text"
  autoComplete="username"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  placeholder="Username"
  className="w-full bg-transparent text-sm outline-none"
  required
/>
            </div>

            {/* Password */}
            <div className="flex items-center gap-3 rounded-xl border border-gray-300 px-3 py-3">
              <KeyRound size={17} className="text-gray-500" />

              <input
  type={showPassword ? "text" : "password"}
  autoComplete="current-password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  placeholder="Password"
  className="w-full bg-transparent text-sm outline-none"
  required
/>

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-md hover:bg-indigo-700"
            >
              Sign in with Dev Credentials
            </button>

            {message && (
              <p role="status" className="text-center text-xs text-amber-600">
                {message}
              </p>
            )}
          </form>

          {/* SSO section */}
          <div className="mt-6">

            <div className="relative mb-6 flex items-center">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="px-3 text-[10px] tracking-wider text-gray-500">
                ENTERPRISE SSO (PRODUCTION REFERENCE)
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <button className="mb-2 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 py-3 text-xs">
              🟦 Sign in with Azure AD SSO
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 py-3 text-xs">
                <ShieldCheck size={14} />
                Okta SSO
              </button>

              <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 py-3 text-xs">
                <Cloud size={14} />
                Google Workspace
              </button>
            </div>
          </div>

          {/* Storage information */}
          <div className="mt-5 flex justify-center border-t border-gray-100 pt-5">
            <span className="flex items-center gap-2 rounded-md bg-gray-100 px-3 py-2 font-mono text-[10px] text-gray-600">
              <HardDrive size={12} />
              s3://prod-app-builds-ap-south-1
            </span>
          </div>
        </div>

        <p className="mt-5 text-center text-[11px] text-gray-500">
          Next.js Internal Console • Region: Asia Pacific (Mumbai) ap-south-1
        </p>
      </div>
    </main>
  );
}
