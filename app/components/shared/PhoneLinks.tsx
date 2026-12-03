import { COMPANY_INFO, telUrl } from "@/lib/constants";

/** The company's numbers, each its own call link, so a card holding them isn't one link. */
export function PhoneLinks() {
  return (
    <span className="flex flex-wrap items-center gap-x-2">
      {COMPANY_INFO.phones.map((phone, index) => (
        <span key={phone} className="inline-flex items-center gap-x-2">
          {index > 0 && <span aria-hidden="true">·</span>}
          <a href={telUrl(phone)} dir="ltr" className="transition-colors duration-200 hover:text-primary">
            {phone}
          </a>
        </span>
      ))}
    </span>
  );
}
