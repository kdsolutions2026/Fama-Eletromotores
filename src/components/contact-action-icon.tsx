import Image from "next/image";
import { Navigation, PhoneCall } from "lucide-react";

export function ContactActionIcon({
  action,
}: {
  action: "whatsapp" | "phone" | "directions";
}) {
  if (action === "whatsapp") {
    return (
      <span
        className="contact-action-icon contact-action-icon-whatsapp"
        aria-hidden="true"
      >
        <Image
          src="/images/whatsapp-white.svg"
          alt=""
          width={16}
          height={16}
          unoptimized
        />
      </span>
    );
  }

  const Icon = action === "phone" ? PhoneCall : Navigation;
  return (
    <span className="contact-action-icon" aria-hidden="true">
      <Icon size={15} />
    </span>
  );
}
