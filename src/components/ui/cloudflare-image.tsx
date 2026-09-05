"use client";

import React from "react";
import { cn } from "@/src/lib/utils";

export interface CloudflareImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  priority?: boolean;
  quality?: number;
  className?: string;
  fallbackSrc?: string;
}

/**
 * Cloudflare Workers compatible Image component.
 * Uses standard responsive images and avoids Vercel-specific Node.js image optimization
 * pipeline (/api/_next/image) which is unsupported on Cloudflare Workers edge runtime.
 */
export function CloudflareImage({
  src,
  alt,
  width,
  height,
  priority,
  className,
  fallbackSrc,
  ...props
}: CloudflareImageProps) {
  const [imgSrc, setImgSrc] = React.useState(src);
  const [hasError, setHasError] = React.useState(false);

  const handleError = () => {
    if (!hasError && fallbackSrc) {
      setImgSrc(fallbackSrc);
      setHasError(true);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      onError={handleError}
      className={cn("transition-opacity duration-300", className)}
      {...props}
    />
  );
}
