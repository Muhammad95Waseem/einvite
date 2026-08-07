"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Invitation } from "@/types/invitation";
import { loadInvitationLocally } from "@/lib/invitation-storage";
import { InvitationRenderer } from "@/components/blocks/InvitationRenderer";

export function LocalFallback({ id }: { id: string }) {
  const [invitation, setInvitation] = useState<Invitation | null | undefined>(undefined);

  useEffect(() => {
    setInvitation(loadInvitationLocally(id));
  }, [id]);

  if (invitation === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-parchment">
        <p className="font-display italic text-chrome-500">Loading invitation…</p>
      </div>
    );
  }

  if (!invitation) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-parchment px-6 text-center">
        <p className="font-display text-xl italic text-ink">We couldn&apos;t find this invitation</p>
        <p className="max-w-xs font-body text-sm text-chrome-500">
          The link may be incomplete, or this invitation was created on a different device.
        </p>
        <Link
          href="/create"
          className="mt-3 rounded-full bg-rosewood px-5 py-2.5 font-ui text-xs font-medium uppercase tracking-widest text-white"
        >
          Create Your Own
        </Link>
      </div>
    );
  }

  return <InvitationRenderer invitation={invitation} />;
}
