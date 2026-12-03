import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

/**
 * A `t.rich` tag rendering a link in the note under a form's submit button:
 * `t.rich("privacyNote", { link: formNoteLink(ROUTES.legal.privacy) })`.
 */
export const formNoteLink = (href: string) =>
  function FormNoteLink(chunks: ReactNode) {
    return (
      <Link href={href} className="underline underline-offset-2 transition-colors hover:text-primary">
        {chunks}
      </Link>
    );
  };
