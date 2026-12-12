import { headingLevel } from "./a11y";
import { cn } from "./cn";
import { Text } from "./text";

/**
 * A group label, the smallest of the app's four headings (BRANDING.md §16): the label over a run
 * of rows or settings (a list's day, a sidebar group, "On this device"), sentence case, Garet 480
 * at `sm` (13/18), `ink-muted`, a level-2 heading. Carries no margins — spacing belongs to the
 * layout around it.
 */
export function SectionLabel({ children, className }: { children: string; className?: string }) {
  return (
    <Text
      variant="label"
      tone="muted"
      {...headingLevel(2)}
      className={cn("font-body-bold", className)}
    >
      {children}
    </Text>
  );
}

/**
 * A section on the paper, between the page's title and a card's (BRANDING.md §16): Nib Pro 600 at
 * `2xl` (22/28), a level-2 heading ("Course content", "Directory").
 */
export function SectionHeading({ children, className }: { children: string; className?: string }) {
  return (
    <Text {...headingLevel(2)} className={cn("font-display-bold text-2xl", className)}>
      {children}
    </Text>
  );
}
