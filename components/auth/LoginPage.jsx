"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { signInDemo } from "@/data/store/auth";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";

const DEMO_EMAIL = "admin@astromul.com";
const DEMO_PASSWORD = "AstroMul123";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const isSignup = mode === "signup";

  function changeMode(nextMode) {
    setMode(nextMode);
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isSignup) {
      setMessage(
        "Your account details are ready. Account creation will be available soon.",
      );
      return;
    }

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "")
      .trim()
      .toLowerCase();
    const password = String(formData.get("password") || "");

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      signInDemo();
      router.push("/account");
      return;
    }
    setMessage(
      "Those details don’t match the demo account. Check the demo credentials below and try again.",
    );
  }

  return (
    <main className="relative overflow-hidden bg-[#fbf8fc] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      <div className="pointer-events-none absolute -left-28 top-12 h-72 w-72 rounded-full bg-[#f2ae1e]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#8b66a6]/10 blur-3xl" />
      <div className="relative mx-auto grid min-h-[620px] w-full max-w-6xl overflow-hidden rounded-[30px] border border-[#eee6ef] bg-white shadow-[0_24px_80px_rgba(47,31,54,0.09)] lg:grid-cols-[0.92fr_1.08fr]">
        <aside className="relative hidden overflow-hidden bg-[#33223a] px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-28 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-8 h-48 w-48 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#f2ae1e]/10 blur-2xl" />
          <Link
            href="/"
            className="relative inline-flex w-fit items-center gap-2 text-lg font-bold text-white no-underline"
          >
            <Image
              src="/images/logo.svg"
              alt="AstroMul"
              width={42}
              height={42}
              className="rounded-full bg-white"
              priority
            />
            Astro<span className="text-[#f2ae1e]">Mul</span>
          </Link>

          <div className="relative max-w-md py-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#f5d68b]">
              <Sparkles size={14} /> YOUR JOURNEY, IN ALIGNMENT
            </div>
            <h1 className="mb-5 text-4xl font-semibold leading-[1.15] tracking-[-0.04em] xl:text-[44px]">
              A little more clarity,{" "}
              <span className="text-[#f2ae1e]">every day.</span>
            </h1>
            <p className="max-w-sm text-[15px] leading-7 text-white/70">
              Your stars have a story to tell. Sign in to pick up where your
              journey left off.
            </p>
          </div>

          <div className="relative flex items-center gap-3 border-t border-white/15 pt-6 text-sm text-white/70">
            <div className="flex -space-x-2">
              <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#33223a] bg-[#f2ae1e] text-xs font-bold text-[#33223a]">
                A
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#33223a] bg-[#e5c8d8] text-xs font-bold text-[#33223a]">
                M
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#33223a] bg-[#b7c9b3] text-xs font-bold text-[#33223a]">
                S
              </span>
            </div>
            <span>Guidance for the path ahead</span>
          </div>
        </aside>

        <section className="flex items-center justify-center px-5 py-8 sm:px-10 sm:py-12 lg:px-14 xl:px-[76px]">
          <div className="w-full max-w-[430px]">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#71685c] no-underline transition hover:text-[#7a5200] lg:hidden"
            >
              <ArrowLeft size={16} /> Back to home
            </Link>
            <div className="mb-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#90650a]">
                Welcome to AstroMul
              </p>
              <h2 className="mb-2 text-[30px] font-bold tracking-[-0.04em] text-[#211e23] sm:text-[34px]">
                {isSignup ? "Create your account" : "Welcome back"}
              </h2>
              <p className="m-0 text-sm leading-6 text-[#71685c]">
                {isSignup
                  ? "Start your journey toward a little more clarity."
                  : "Sign in to continue your journey with the stars."}
              </p>
            </div>

            <div
              className="mb-7 grid grid-cols-2 rounded-xl bg-[#f6f2f7] p-1"
              role="tablist"
              aria-label="Account access"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isSignup}
                onClick={() => changeMode("login")}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${!isSignup ? "bg-white text-[#211e23] shadow-sm" : "text-[#71685c] hover:text-[#211e23]"}`}
              >
                Log in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isSignup}
                onClick={() => changeMode("signup")}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${isSignup ? "bg-white text-[#211e23] shadow-sm" : "text-[#71685c] hover:text-[#211e23]"}`}
              >
                Sign up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignup && (
                <label className="block text-sm font-semibold text-[#373039]">
                  Full name
                  <input
                    required
                    autoComplete="name"
                    name="name"
                    placeholder="Your name"
                    className="mt-2 block h-12 w-full rounded-xl border border-[#e9e2ee] bg-white px-4 text-sm font-normal outline-none transition placeholder:text-[#a69ca7] focus:border-[#c99720] focus:ring-4 focus:ring-[#f2ae1e]/15"
                  />
                </label>
              )}
              <label className="block text-sm font-semibold text-[#373039]">
                Email address
                <input
                  required
                  type="email"
                  autoComplete="email"
                  name="email"
                  placeholder="you@example.com"
                  className="mt-2 block h-12 w-full rounded-xl border border-[#e9e2ee] bg-white px-4 text-sm font-normal outline-none transition placeholder:text-[#a69ca7] focus:border-[#c99720] focus:ring-4 focus:ring-[#f2ae1e]/15"
                />
              </label>
              <label className="block text-sm font-semibold text-[#373039]">
                Password
                <span className="relative mt-2 block">
                  <input
                    required
                    minLength={8}
                    type={showPassword ? "text" : "password"}
                    autoComplete={
                      isSignup ? "new-password" : "current-password"
                    }
                    name="password"
                    placeholder="At least 8 characters"
                    className="h-12 w-full rounded-xl border border-[#e9e2ee] bg-white px-4 pr-12 text-sm font-normal outline-none transition placeholder:text-[#a69ca7] focus:border-[#c99720] focus:ring-4 focus:ring-[#f2ae1e]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute inset-y-0 right-0 grid w-12 place-items-center text-[#8b7b67] hover:text-[#33223a]"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </span>
              </label>
              {isSignup ? (
                <label className="flex items-start gap-2.5 pt-1 text-xs leading-5 text-[#71685c]">
                  <input
                    required
                    type="checkbox"
                    className="mt-1 accent-[#b17b00]"
                  />
                  I agree to the{" "}
                  <a
                    href="#terms"
                    className="font-semibold text-[#7a5200] underline underline-offset-2"
                  >
                    Terms of Service
                  </a>{" "}
                  and Privacy Policy.
                </label>
              ) : (
                <div className="flex items-center justify-between gap-3 pt-0.5 text-xs">
                  <label className="flex items-center gap-2 text-[#71685c]">
                    <input type="checkbox" className="accent-[#b17b00]" />
                    Remember me
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setMessage("Password recovery will be available soon.")
                    }
                    className="font-semibold text-[#7a5200] hover:text-[#4e3560]"
                  >
                    Forgot password?
                  </button>
                </div>
              )}
              <button
                type="submit"
                className="group mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#f2ae1e] px-5 text-sm font-bold text-[#2a2118] shadow-[0_5px_14px_rgba(242,174,30,0.2)] transition hover:bg-[#e9a510] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#90650a]"
              >
                {isSignup ? "Create account" : "Log in to your account"}
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
              {message && (
                <p
                  role="status"
                  className={`rounded-xl border px-3 py-2.5 text-xs leading-5 ${message.startsWith("Demo login successful") ? "border-[#cde8dc] bg-[#f0fbf5] text-[#176344]" : "border-[#f0dfb4] bg-[#fff9e9] text-[#6e5112]"}`}
                >
                  {message}
                </p>
              )}
            </form>
            <p className="mt-7 text-center text-sm text-[#71685c]">
              {isSignup ? "Already have an account?" : "New to AstroMul?"}{" "}
              <button
                type="button"
                onClick={() => changeMode(isSignup ? "login" : "signup")}
                className="font-bold text-[#7a5200] hover:text-[#4e3560]"
              >
                {isSignup ? "Log in" : "Create an account"}
              </button>
            </p>
            <p className="mt-8 text-center text-[11px] leading-5 text-[#988e9a]">
              By continuing, you agree to AstroMul&apos;s Terms of Service and
              acknowledge our Privacy Policy.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
