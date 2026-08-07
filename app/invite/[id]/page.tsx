import { InvitationRenderer } from "@/components/blocks/InvitationRenderer";
import { decodeInvitationParam } from "@/lib/invitation-storage";
import { LocalFallback } from "./LocalFallback";

export default function InvitePage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { d?: string };
}) {
  if (searchParams.d) {
    const invitation = decodeInvitationParam(searchParams.d, params.id);
    if (invitation) {
      return <InvitationRenderer invitation={invitation} />;
    }
  }

  return <LocalFallback id={params.id} />;
}
