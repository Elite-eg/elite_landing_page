import { useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";
import { FiPlus } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import { Reveal } from "@/app/components/shared/Reveal";
import { whatsappUrl } from "@/lib/constants";

/** TBD: a self-serve way to add a system; until then a WhatsApp message to the company. */
export function SubDomainsHelp() {
  const t = useTranslations("profile.subDomains.help");

  return (
    <Reveal>
      <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-navy-200 bg-surface/60 p-5 sm:flex-row sm:items-center sm:p-6">
        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-albiruni/10 text-albiruni">
          <FiPlus className="size-5" />
        </span>
        <div className="flex flex-1 flex-col gap-1">
          <h2 className="font-semibold text-body">{t("title")}</h2>
          <p className="text-caption text-content">{t("text")}</p>
        </div>
        <Button href={whatsappUrl(t("message"))} external variant="outline" icon={<FaWhatsapp />} iconPosition="start" className="self-start sm:self-center">
          {t("action")}
        </Button>
      </div>
    </Reveal>
  );
}
