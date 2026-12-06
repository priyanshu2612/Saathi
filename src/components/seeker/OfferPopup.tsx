"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { formatCountdown, useRechargeOffer } from "@/lib/useRechargeOffer";
import { markOfferPopupSeen, offerPopupSeen } from "@/lib/offerPopup";
import { readWelcomeCall } from "@/lib/welcomeCall";

const COLORS = ["#E8734A", "#F5B942", "#00A699", "#FF6B9D", "#7C5CFF", "#4DB6FF"];

/** One-shot burst of confetti, falling from the top of the popup. */
function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 1.8 + Math.random() * 1.4,
        size: 6 + Math.random() * 6,
        drift: (Math.random() - 0.5) * 120,
        color: COLORS[i % COLORS.length],
        round: i % 3 === 0,
      })),
    []
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {pieces.map((p, i) => (
        <span
          key={i}
          className="absolute -top-3 animate-confetti opacity-0"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 1.6,
            borderRadius: p.round ? "50%" : 2,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            ["--drift" as string]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

/** After sign-in: a playful "bonus coins, claim before the timer ends" popup. */
export default function OfferPopup() {
  const router = useRouter();
  const { active, secondsLeft, bonusCoins } = useRechargeOffer();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open || !active || offerPopupSeen()) return;
    // A brand-new signup gets the welcome call first; don't stack popups.
    if (readWelcomeCall()?.state === "pending") return;
    markOfferPopupSeen();
    setOpen(true);
  }, [active, open]);

  useEffect(() => {
    if (open && !active) setOpen(false);
  }, [open, active]);

  if (!open) return null;

  return (
    <div className="fixed inset-y-0 left-1/2 z-[95] flex w-full max-w-[430px] -translate-x-1/2 items-center justify-center bg-black/60 px-6 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full animate-popIn overflow-hidden rounded-[28px] bg-card px-6 pb-6 pt-8 text-center shadow-float"
      >
        <Confetti />
        <div className="relative mx-auto h-32 w-32 animate-wiggle">
          <Image src="/gifts/surprise-box.png" alt="" fill sizes="128px" className="object-contain" priority />
        </div>
        <h2 className="relative mt-3 font-display text-[26px] leading-tight text-dusk-900">
          +{bonusCoins} free coins!
        </h2>
        <p className="relative mt-1 text-[14px] text-dusk-500">Recharge before time runs out.</p>
        <div className="relative mx-auto mt-4 w-fit rounded-full bg-warmth-50 px-5 py-2 text-[24px] font-bold tabular-nums text-warmth-600">
          {formatCountdown(secondsLeft)}
        </div>
        <button
          onClick={() => {
            setOpen(false);
            router.push("/wallet");
          }}
          className="tap-target relative mt-5 w-full rounded-full bg-gradient-to-br from-warmth-400 to-warmth-600 py-3.5 text-[16px] font-semibold text-white shadow-warm-sm active:scale-[0.98]"
        >
          Claim now
        </button>
        <button
          onClick={() => setOpen(false)}
          className="tap-target relative mt-2 w-full py-2 text-[13px] text-dusk-400"
        >
          Not now
        </button>
      </div>
    </div>
  );
}
