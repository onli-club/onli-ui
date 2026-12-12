import { View } from "react-native";
import { SvgXml } from "react-native-svg";
import { LOGO_ASPECT, type LogoTone, logoSvg } from "../logo";

/** The logo's height in px of artwork; its width follows from it. */
const HEIGHTS = { sm: 24, md: 28 } as const;

/**
 * The logo, from `@onli/ui/logo`. The a11y props live on the View, never on SvgXml: on web
 * react-native-svg forwards every prop to the raw <svg> element.
 */
export function Wordmark({
  size = "md",
  tone = "ink",
  className,
}: {
  /** A step, or px for a slot the steps do not fit (the app's top bar). */
  size?: keyof typeof HEIGHTS | number;
  tone?: LogoTone;
  className?: string;
}) {
  const height = typeof size === "number" ? size : HEIGHTS[size];
  return (
    <View accessible accessibilityRole="image" accessibilityLabel="Onli" className={className}>
      <SvgXml xml={logoSvg(tone)} width={height * LOGO_ASPECT} height={height} />
    </View>
  );
}
