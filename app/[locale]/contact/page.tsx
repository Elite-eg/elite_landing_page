import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { ContactSection } from "./components/ContactSection";

export const generateMetadata = pageMetadata({ namespace: "contact.meta", path: ROUTES.contact });

export default function ContactPage() {
  return <ContactSection />;
}
