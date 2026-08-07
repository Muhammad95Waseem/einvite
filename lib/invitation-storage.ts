import type { Invitation } from "@/types/invitation";
import {
  compressToEncodedURIComponent,
  decompressFromEncodedURIComponent,
} from "./lz-string";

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

// ---------------------------------------------------------------------------
// Minification helpers – strip empty strings & redundant fields to shrink JSON
// before compression.
// ---------------------------------------------------------------------------

/** Recursively remove keys whose value is an empty string. */
function stripEmpty(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(stripEmpty);
  if (obj !== null && typeof obj === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      if (v === "") continue; // drop empty strings
      out[k] = stripEmpty(v);
    }
    return out;
  }
  return obj;
}

/** Re-add empty-string defaults for any keys that were stripped during minification. */
function restoreDefaults(obj: unknown): unknown {
  // The consumer (JSON.parse → as Invitation) will naturally have `undefined`
  // for stripped keys. Components already guard with `content.xyz ? … : null`,
  // so missing keys are safe. No restoration needed.
  return obj;
}

// ---------------------------------------------------------------------------
// Public encode / decode – LZ-String compressed, URL-safe
// ---------------------------------------------------------------------------

/**
 * Encodes an invitation into a compact, URL-safe string.
 * 1. Strip the `id` field (it's already in the URL path).
 * 2. Remove all empty-string values.
 * 3. Minify JSON (no whitespace).
 * 4. Compress with LZ-String → URI-component-safe encoding.
 */
export function encodeInvitationParam(invitation: Invitation): string {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { id: _id, ...rest } = invitation;
  const minified = stripEmpty(rest);
  const json = JSON.stringify(minified);
  return compressToEncodedURIComponent(json);
}

/**
 * Decodes a compressed invitation parameter back into an Invitation object.
 * Supports both the new compressed format and the legacy URL-encoded JSON format
 * for backwards compatibility with previously-generated links.
 */
export function decodeInvitationParam(param: string, id?: string): Invitation | null {
  try {
    // Try new compressed format first
    const decompressed = decompressFromEncodedURIComponent(param);
    if (decompressed) {
      const parsed = JSON.parse(decompressed) as Partial<Invitation>;
      restoreDefaults(parsed);
      return { id: id ?? parsed.id ?? "", ...parsed } as Invitation;
    }
  } catch {
    // Fall through to legacy format
  }

  try {
    // Legacy: raw URL-encoded JSON
    return JSON.parse(decodeURIComponent(param)) as Invitation;
  } catch {
    return null;
  }
}

/** Builds the shareable link: self-contained via `?d=`, so it works on any device. */
export function buildInvitationLink(invitation: Invitation, origin: string): string {
  return `${origin}/invite/${invitation.id}?d=${encodeInvitationParam(invitation)}`;
}
