import { useEffect, useState } from "react";
import { AccessibilityInfo, Platform } from "react-native";

/**
 * Speak a message to the screen reader. `aria-live` regions cover web and Android, but iOS
 * VoiceOver only reacts to an explicit announcement, so live-region components call this too.
 */
export function announce(message: string) {
  if (Platform.OS === "ios" && message) AccessibilityInfo.announceForAccessibility(message);
}

/**
 * Whether the person asked the OS (or, on web, the browser) to reduce motion. Starts `false`
 * and settles once the async query answers, then follows changes.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((v) => live && setReduced(v))
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduced);
    return () => {
      live = false;
      sub.remove();
    };
  }, []);
  return reduced;
}

/**
 * Marks the current one of a set of links or buttons; spread it onto the pressable:
 * `aria-current` on the web, where `aria-selected` is only valid on tabs, options and grid rows,
 * and `selected` on native. RN's types have no `aria-current`, hence the untyped object;
 * react-native-web forwards it.
 */
export const currentState = (on: boolean): object =>
  Platform.OS === "web" ? { "aria-current": on } : { "aria-selected": on };

/**
 * A heading's role and level, so screen-reader users can jump between headings; spread it onto a
 * `Text`. RN's types have no `aria-level`, hence the untyped object; react-native-web renders it.
 */
export const headingLevel = (level: 1 | 2 | 3): object => ({
  accessibilityRole: "header",
  "aria-level": level,
});
