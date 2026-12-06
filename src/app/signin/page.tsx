"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PrimaryButton from "@/components/ui/PrimaryButton";
import Logo from "@/components/ui/Logo";
import LegalLinks from "@/components/ui/LegalLinks";
import { useAppState } from "@/lib/store";
import { isDemoMode } from "@/lib/supabase/client";
import { OTP_ENABLED } from "@/lib/data/backend";

// Photo numbers (public/login/NN.webp) shown in each of the three rows.
const ROWS = [
  [1, 5, 9, 2],
  [6, 10, 3, 7],
  [11, 4, 8, 12],
];

export default function SignInPage() {
  const router = useRouter();
  const { checkPhone } = useAppState();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setLoading(true);
    const result = await checkPhone(phone);
    setLoading(false);
    if (result.ok) {
      // New numbers verify by SMS first; returning users just enter their PIN.
      const needsOtp = OTP_ENABLED && !isDemoMode && !result.exists;
      router.push(needsOtp ? "/signin/otp" : "/signin/pin");
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="flex h-[100dvh] flex-col bg-linen-50">
      <div className="flex shrink-0 justify-center pb-3 pt-[max(20px,env(safe-area-inset-top))]">
        <Logo className="h-9 w-auto" />
      </div>

      {/* Three rows of faces drifting endlessly, in alternating directions. */}
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden" aria-hidden>
        {ROWS.map((row, i) => (
          <div key={i} className="min-h-0 flex-1 overflow-hidden">
            <div
              className={`flex h-full w-max ${i % 2 === 0 ? "animate-marqueeLeft" : "animate-marqueeRight"}`}
              style={{ animationDuration: `${36 + i * 6}s` }}
            >
              {[...row, ...row].map((n, k) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={k}
                  src={`/login/${String(n).padStart(2, "0")}.webp`}
                  alt=""
                  draggable={false}
                  className="mr-3 h-full w-auto shrink-0 rounded-2xl object-cover"
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Always visible: phone number + Continue. */}
      <div className="shrink-0 rounded-t-[28px] bg-linen-50 px-6 pb-[max(16px,env(safe-area-inset-bottom))] pt-5 shadow-[0_-12px_32px_-12px_rgba(0,0,0,0.18)]">
        <h1 className="font-display text-[22px] leading-tight text-dusk-900">Talk to someone who gets it</h1>
        <div className="mt-3 flex items-center overflow-hidden rounded-xl2 border border-linen-200 bg-linen-100 focus-within:border-warmth-500">
          <span className="border-r border-linen-200 px-4 py-3.5 text-[15px] text-dusk-700">+91</span>
          <input
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
              setError(null);
            }}
            inputMode="numeric"
            placeholder="Enter phone number"
            aria-label="Phone number"
            className="flex-1 bg-transparent px-4 py-3.5 text-[15px] text-dusk-900 outline-none"
          />
        </div>
        {error && <p className="mt-2 text-[13px] text-warmth-600">{error}</p>}
        <div className="mt-3">
          <PrimaryButton onClick={handleContinue} disabled={phone.length < 10 || loading}>
            {loading ? "Checking…" : "Continue"}
          </PrimaryButton>
        </div>
        <div className="[&>nav]:mt-3">
          <LegalLinks />
        </div>
      </div>
    </div>
  );
}
