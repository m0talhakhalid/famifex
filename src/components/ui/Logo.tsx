import { brand } from "@/content/brand";

/**
 * Famifex lockup: three-piece F mark plus Famifex wordmark (outlined paths).
 * Files live in /public/brand. Aspect ratio 236.3 : 48.
 */
export function Logo({ dark = false, height = 36, className = "" }: { dark?: boolean; height?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={dark ? "/brand/famifex-logo-white.svg" : "/brand/famifex-logo.svg"}
      alt={brand.name}
      width={Math.round((height * 236.3) / 48)}
      height={height}
      className={`block h-auto max-w-full ${className}`}
      style={{ height }}
    />
  );
}

export function Mark({ dark = false, size = 32, className = "" }: { dark?: boolean; size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={dark ? "/brand/famifex-mark-white.svg" : "/brand/famifex-mark.svg"}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={className}
    />
  );
}
