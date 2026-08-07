import type { Invitation } from "@/types/invitation";

const STORAGE_PREFIX = "einvite:invitation:";
const INDEX_KEY = "einvite:index";

export interface InvitationSummary {
  id: string;
  title: string;
  updatedAt: number;
}

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/** Saves to this browser's localStorage so the creator can come back and keep editing. */
export function saveInvitationLocally(invitation: Invitation): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_PREFIX + invitation.id, JSON.stringify(invitation));

    const index = listLocalInvitations().filter((entry) => entry.id !== invitation.id);
    index.unshift({ id: invitation.id, title: invitation.title, updatedAt: Date.now() });
    window.localStorage.setItem(INDEX_KEY, JSON.stringify(index.slice(0, 20)));
  } catch {
    // localStorage can throw in private-browsing / storage-full situations; failing
    // silently is fine here since the URL-encoded link remains fully functional.
  }
}

export function loadInvitationLocally(id: string): Invitation | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + id);
    return raw ? (JSON.parse(raw) as Invitation) : null;
  } catch {
    return null;
  }
}

export function listLocalInvitations(): InvitationSummary[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(INDEX_KEY);
    return raw ? (JSON.parse(raw) as InvitationSummary[]) : [];
  } catch {
    return [];
  }
}

/** Encodes the full invitation into a URL query value so the link is self-contained. */
export function encodeInvitationParam(invitation: Invitation): string {
  return encodeURIComponent(JSON.stringify(invitation));
}

export function decodeInvitationParam(param: string): Invitation | null {
  try {
    return JSON.parse(decodeURIComponent(param)) as Invitation;
  } catch {
    return null;
  }
}

/** Builds the shareable link: self-contained via `?d=`, so it works on any device. */
export function buildInvitationLink(invitation: Invitation, origin: string): string {
  return `${origin}/invite/${invitation.id}?d=${encodeInvitationParam(invitation)}`;
}
