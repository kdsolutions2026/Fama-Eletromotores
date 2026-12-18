import Image from "next/image";
import type { ReactNode } from "react";
import type { socialProfiles } from "@/lib/site";

type SocialProfile = (typeof socialProfiles)[number];

export function SocialProfileIcon({
  profile,
  size,
}: {
  profile: SocialProfile;
  size: number;
}) {
  return (
    <Image
      className="social-profile-icon"
      src={`/images/${profile.platform}-logo.png`}
      alt=""
      width={size}
      height={size}
    />
  );
}

export function SocialProfileLink({
  profile,
  iconSize,
  className,
  children,
}: {
  profile: SocialProfile;
  iconSize?: number;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      className={className}
      href={profile.href}
      target="_blank"
      rel="noopener noreferrer"
      data-event={`${profile.platform}_click`}
    >
      {iconSize && <SocialProfileIcon profile={profile} size={iconSize} />}
      {children ?? profile.label}
    </a>
  );
}
