"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { COMPANY_CHANNELS } from "@/app/components/shared/companyChannels";
import { ContactChannelCard, type ContactChannelContent } from "@/app/components/shared/ContactChannelCard";
import { COMPANY_INFO, COMPANY_MAP_URL } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { CONTACT_CHANNELS, type ContactChannelKey } from "../data/contactData";
import { useAppLocale } from "@/lib/locale";

export interface ContactChannelListProps {
  className?: string;
}

export function ContactChannelList({ className }: ContactChannelListProps) {
  const t = useTranslations("contact.channels");
  const locale = useAppLocale();

  const contents: Record<ContactChannelKey, ContactChannelContent> = {
    ...COMPANY_CHANNELS,
    // TBD: open the Maher chat once the bot exists; until then the card only informs.
    maher: { value: t("maher.value") },
    address: { value: COMPANY_INFO.address[locale], href: COMPANY_MAP_URL, external: true },
  };

  return (
    <motion.ul variants={staggerContainer} aria-label={t("label")} className={cn("flex flex-col gap-3", className)}>
      {CONTACT_CHANNELS.map(({ key, icon, tone }) => {
        const { value, href, external } = contents[key];
        return (
          <motion.li key={key} variants={fadeInUp}>
            <ContactChannelCard icon={icon} tone={tone} title={t(`${key}.title`)} href={href} external={external}>
              {value}
            </ContactChannelCard>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
