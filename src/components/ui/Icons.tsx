/**
 * Famifex line icons.
 *
 * Drawn on a 24 x 24 grid with a 1.5 stroke, square caps and mitred joins, so
 * they stay legible at small sizes.
 * Live area is roughly 3 to 21. The only filled shape is an optional coral
 * "node" (a small square, like the coral piece of the logo); it renders in the
 * accent colour via `accentClassName` (default `text-accent`). Pass
 * `accentClassName=""` for a one-colour icon.
 */

type IconDef = { s: readonly string[]; a: readonly string[] };

const ICONS = {
  "download": {
    s: ["M12 3.5v11", "M7.5 10l4.5 4.5 4.5-4.5", "M3.5 15.5v5h17v-5"],
    a: [],
  },
} as const satisfies Record<string, IconDef>;

export type IconName = keyof typeof ICONS;


type IconProps = {
  name: IconName;
  className?: string;
  /** Accessible label. Without it the icon is decorative (aria-hidden). */
  title?: string;
  /** Class for the coral accent node. Defaults to "text-accent". */
  accentClassName?: string;
};

export function Icon({ name, className, title, accentClassName = "text-accent" }: IconProps) {
  const def: IconDef = ICONS[name];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      strokeMiterlimit={2}
      className={className}
      width={24}
      height={24}
      focusable="false"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      {title ? <title>{title}</title> : null}
      {def.s.map((d) => (
        <path key={d} d={d} />
      ))}
      {def.a.map((d) => (
        <path key={d} d={d} className={accentClassName || undefined} fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}
