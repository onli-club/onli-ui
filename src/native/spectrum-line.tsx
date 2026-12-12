import { Platform, View, type ViewStyle } from "react-native";
import { spectrum } from "../tokens/colors";

const STOPS = spectrum.map((s) => `${s.color} ${s.at}%`).join(", ");

/**
 * A view's CSS background image (a `linear-gradient(...)`). React Native draws one only through
 * `experimental_backgroundImage` (New Architecture); react-native-web passes an unknown style key
 * straight to CSS, where the property is `background-image`.
 */
export const gradientStyle = (image: string): ViewStyle =>
  Platform.OS === "web"
    ? ({ backgroundImage: image } as unknown as ViewStyle)
    : { experimental_backgroundImage: image };

/**
 * A view filled with the spectrum along `angle` (CSS degrees: 90, the default, runs left to
 * right, 180 top to bottom), laid across its own box so it always ends in Club Blue. `className`
 * sizes it. Progress moments and the brand's own art only, never behind body copy.
 */
export function SpectrumLine({ angle = 90, className }: { angle?: number; className?: string }) {
  return (
    <View
      aria-hidden
      className={className}
      style={gradientStyle(`linear-gradient(${angle}deg, ${STOPS})`)}
    />
  );
}
