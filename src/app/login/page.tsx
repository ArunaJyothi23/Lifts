"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { auth, isFirebaseConfigured } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function AdminLoginPage() {
  const router = useRouter();
  // Fixed standard administrative credentials as requested
  const [username, setUsername] = useState("admin123@gmail.com");
  const [password, setPassword] = useState("admin123");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);

    const cleanUser = username.trim();
    const cleanPass = password.trim();

    if (!cleanUser || !cleanPass) {
      setErrorMessage("Please enter both administrator email and password.");
      setLoading(false);
      return;
    }

    // STRICT FIREBASE AUTHENTICATION ENFORCED - NO BACKDOORS
    if (!isFirebaseConfigured || !auth) {
      setErrorMessage("Firebase is not initialized. Please ensure your environment is configured.");
      setLoading(false);
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, cleanUser, cleanPass);
      const user = userCredential.user;

      if (typeof window !== "undefined") {
        localStorage.setItem(
          "vl_admin_session",
          JSON.stringify({
            adminUser: user.email || cleanUser,
            role: "ADMINISTRATOR",
            uid: user.uid,
            source: "firebase_auth",
            loggedAt: new Date().toISOString(),
          })
        );
      }
      router.push("/admin");
    } catch (fbErr: any) {
      console.error("Firebase Auth failed:", fbErr.code);
      let friendlyError = "Invalid administrator credentials. Access restricted.";
      if (
        fbErr.code === "auth/invalid-credential" ||
        fbErr.code === "auth/user-not-found" ||
        fbErr.code === "auth/wrong-password"
      ) {
        friendlyError = "Access denied: Incorrect email or password. Only registered Firebase administrators can enter.";
      } else if (fbErr.code === "auth/too-many-requests") {
        friendlyError = "Too many failed attempts. Temporary lockout engaged for security. Please try again later.";
      } else if (fbErr.code === "auth/invalid-email") {
        friendlyError = "Please enter a valid administrator email address.";
      }
      setErrorMessage(friendlyError);
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-purple-50/40 text-slate-900 flex flex-col items-center justify-center p-4 sm:p-6 font-sans antialiased selection:bg-[#863078] selection:text-white relative overflow-hidden">
      {/* Subtle Architectural Background Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[360px] bg-gradient-to-r from-[#a22b51]/8 via-[#863078]/8 to-[#423887]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-[440px] mx-auto relative z-10">
        {/* Main Centered Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl border border-slate-200/80 shadow-[0_24px_60px_-15px_rgba(66,56,135,0.12)] overflow-hidden">
          {/* Top Brand Gradient Accent Strip */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#a22b51] via-[#863078] to-[#423887]" />

          <div className="p-7 sm:p-8">
            {/* Top Bar: Back Button + Logo */}
            <div className="relative flex items-center justify-center mb-5">
              <Link
                href="/"
                className="absolute left-0 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-[11px] font-semibold text-slate-600 hover:text-slate-900 transition-all active:scale-95 group"
                title="Return to website"
              >
                <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
                <span>Back</span>
              </Link>

              <div className="relative h-10 w-32">
                <Image
                  src="/images/vision-lifts-logo.png"
                  alt="Vision Lifts & Solutions"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Heading */}
            <div className="text-center mb-5">
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                Admin Sign In
              </h1>
              <p className="text-[11px] text-slate-500 mt-1">
                Operations &amp; Compliance Command Centre
              </p>
            </div>

            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700 flex items-start gap-2">
                <span className="shrink-0">⚠️</span>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="admin@visionlifts.com"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50/80 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#863078] focus:ring-2 focus:ring-[#863078]/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50/80 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#863078] focus:ring-2 focus:ring-[#863078]/15 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Session & Firebase Auth Status */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 text-[11px] font-medium">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-3.5 h-3.5 rounded border-slate-300 text-[#863078] focus:ring-[#863078] cursor-pointer"
                  />
                  <span>Remember session</span>
                </label>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[10px] text-emerald-700 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Firebase Auth
                </span>
              </div>

              {/* Primary Brand Gradient Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#a22b51] via-[#863078] to-[#423887] hover:opacity-95 active:scale-[0.99] text-white font-bold text-xs tracking-wide rounded-xl transition-all shadow-md shadow-purple-950/15 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 mt-1"
              >
                {loading ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <span>Sign In to Dashboard</span>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Clean External Footer */}
        <p className="text-[11px] text-slate-400 text-center mt-5">
          © {new Date().getFullYear()} Vision Lifts &amp; Solutions · Protected Admin Workspace
        </p>
      </div>
    </main>
  );
}
