"use client";

import { useWaitlistModal } from "../context/WaitlistModalContext";
import { usePartnerModal } from "../context/PartnerModalContext";
import { useLaunched } from "../hooks/useLaunchClock";
import { appUrl, partnerJoinUrl, PARTNER_SIGNUP_OPEN, type AppPlacement } from "@/lib/links";
import { LAUNCH_CTA_LABEL } from "@/lib/launch";

/**
 * Every "send" button on the page. It follows the existing launch switch
 * (lib/launch.ts + NEXT_PUBLIC_APP_OPEN): once SendEbun is live it links
 * into the app; before that it opens the early-access modal, so no visitor
 * reaches a checkout that isn't open yet.
 */
export function PrimaryCta({
  className,
  placement,
  label = LAUNCH_CTA_LABEL,
}: {
  className: string;
  placement: AppPlacement;
  label?: string;
}) {
  const launched = useLaunched();
  const { openModal, mounted, hasJoined } = useWaitlistModal();

  if (launched) {
    return (
      <a href={appUrl(placement)} className={className}>
        {label}
      </a>
    );
  }
  return (
    <button type="button" onClick={openModal} className={className}>
      {mounted && hasJoined ? "You’re on the list" : "Join early access"}
    </button>
  );
}

/**
 * "Become a partner": the app's two-screen sign-up once it's open
 * (PARTNER_SIGNUP_OPEN), the partner form here until then.
 */
export function PartnerButton({
  className,
  children,
  placement,
}: {
  className?: string;
  children: React.ReactNode;
  placement: "navbar" | "menu" | "footer";
}) {
  const { openPartnerModal } = usePartnerModal();
  if (PARTNER_SIGNUP_OPEN) {
    return (
      <a href={partnerJoinUrl(placement)} className={className}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={openPartnerModal} className={className}>
      {children}
    </button>
  );
}
