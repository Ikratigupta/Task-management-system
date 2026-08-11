"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white px-4">

      {/* Pyramid Logo */}
      <div className="flex items-center gap-2 mb-10">
        <div className="w-7 h-7 rounded-lg bg-[#171717] flex items-center justify-center">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 4L19 18H5L12 4Z"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M12 4V18"
              stroke="white"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <span className="text-sm font-semibold text-[#171717]">
          Pyramid
        </span>
      </div>

      {/* Heading */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-[#171717]">
          Let's get back on track
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Enter your email below to login to your account.
        </p>
      </div>

      {/* Login Card */}
      <div className="mt-8 w-full max-w-[385px] rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

        {/* Guest Login */}
        <button
          onClick={() => router.push("/dashboard")}
          className="w-full rounded-full bg-[#171717] py-3 text-sm font-medium text-white transition hover:bg-black"
        >
          Continue as Guest
        </button>

        {/* Divider */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />

          <span className="text-xs text-gray-400">
            OR
          </span>

          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Google Login */}
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white py-3 text-sm font-medium text-[#171717] transition hover:bg-gray-50"
        >
          <span className="font-bold">G</span>
          Login with Google
        </button>

      </div>

      {/* Terms */}
      <p className="mt-6 max-w-[385px] text-center text-xs text-gray-400">
        By continuing, you agree to our{" "}
        <span className="text-gray-600 underline">
          Terms of Service
        </span>{" "}
        and{" "}
        <span className="text-gray-600 underline">
          Privacy Policy
        </span>
        .
      </p>

    </main>
  );
}