import type { ReactNode } from "react";
import { View } from "react-native";
import Svg, { Circle, G, Path } from "react-native-svg";
import { ringArcs } from "../progress-art";
import { semantic } from "../tokens/colors";

/**
 * A progress ring (`ringArcs` in progress-art.ts): a pale track and, clockwise from the top, the
 * filled part in the spectrum, its colour running along the arc. `children` sit in its centre (a
 * day count, a glyph). Decorative: the parent names what it measures. Used by the streak, the
 * batch's progress pill and the course's banner slide; `onColor` for a ring on a photo or a
 * colour, whose track is then white at 26%.
 */
export function Ring({
  size,
  stroke = 4,
  value,
  onColor = false,
  children,
}: {
  size: number;
  stroke?: number;
  /** 0 to 1. */
  value: number;
  onColor?: boolean;
  children?: ReactNode;
}) {
  const { r, c, arcs, ends } = ringArcs(size, stroke, value);
  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      {/* the a11y props stay off the Svg: on web react-native-svg forwards them to <svg> */}
      <View aria-hidden style={{ position: "absolute", top: 0, left: 0 }}>
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <Circle
            cx={c}
            cy={c}
            r={r}
            fill="none"
            stroke={semantic[onColor ? "ink-inverse" : "surface-sunken"]}
            strokeOpacity={onColor ? 0.26 : 1}
            strokeWidth={stroke}
          />
          <G fill="none" strokeWidth={stroke}>
            {arcs.map((a) => (
              <Path key={a.d} d={a.d} stroke={a.color} />
            ))}
          </G>
          {ends.map((e) => (
            <Circle key={`${e.x} ${e.y}`} cx={e.x} cy={e.y} r={stroke / 2} fill={e.color} />
          ))}
        </Svg>
      </View>
      {children}
    </View>
  );
}
