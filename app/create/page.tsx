import { Builder } from "@/components/builder/Builder";
import { createBlankInvitation, createInvitationFromTemplate, getTemplate } from "@/lib/templates";

export default function CreatePage({
  searchParams,
}: {
  searchParams: { template?: string; blank?: string };
}) {
  const invitation = searchParams.blank
    ? createBlankInvitation("My Invitation")
    : createInvitationFromTemplate(
        getTemplate(searchParams.template ?? "classic-wedding"),
        "My Invitation",
      );

  return <Builder initialInvitation={invitation} />;
}
