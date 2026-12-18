"use client";

import Image from "next/image";
import { useState } from "react";
import { Settings } from "lucide-react";

export function ProductImage({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 767px) 85vw, 25vw",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <div className="image-fallback">
        <Settings size={40} aria-hidden="true" />
        <span>Imagem do equipamento indisponível</span>
      </div>
    );
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailed(true)}
    />
  );
}
