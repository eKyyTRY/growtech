import Image from "next/image";

export function BrandLogo({
  size = 36,
  priority = false,
  className = "",
}: {
  size?: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-flex flex-none ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/logo.png"
        alt="Logo GrowTech Innovation"
        width={size}
        height={size}
        priority={priority}
        className="size-full"
      />
      <span aria-hidden="true" className="brand-logo-shine">
        <span className="brand-logo-streak" />
      </span>
    </span>
  );
}
