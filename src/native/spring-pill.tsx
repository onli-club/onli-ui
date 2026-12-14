import { useMemo } from "react";
import { View, type ViewStyle } from "react-native";
import { pillReach, stretchTo } from "../spring";
import { SPRING, springKept } from "./easing";
import { SpringView } from "./spring-view";

/** The natural width of a middle piece: any will do, its scale makes up the rest. */
const MID = 100;
const ALL = { left: 1, right: 1 } as const;

/**
 * A pill that springs from place to place by `transform` alone (docs/COMPONENTS.md → SpringView),
 * so a page busy rendering cannot stall it or leave it with one place's spot and another's width:
 * two round ends, each on its own curve (`keeps`, from `pillKeeps`), and two pieces reaching from
 * each end's centre toward the other's (`pillReach`), so they always meet and neither passes the
 * other end's centre. A switch's thumb (`Segmented`) and the dock's white pill from `md`.
 */
export function SpringPill({
  left,
  right,
  height,
  color,
  moving,
  keeps = ALL,
  shadow,
}: {
  /** Its edges, in the view it is drawn in, from that view's top left corner. */
  left: number;
  right: number;
  height: number;
  color: string;
  /** Whether a change of place moves on the spring; otherwise it is simply there. */
  moving: boolean;
  /** How much of the spring's overshoot each end keeps, 0 to 1: all of it unless said. */
  keeps?: { left: number; right: number };
  /** A shadow, cast by each piece. */
  shadow?: string;
}) {
  const leftSpring = useMemo(() => springKept(keeps.left), [keeps.left]);
  const rightSpring = useMemo(() => springKept(keeps.right), [keeps.right]);
  const reach = pillReach(right - left, height);
  const half = height / 2;
  const anchor: ViewStyle = { position: "absolute", top: 0, left: 0, width: 0, height };
  const fill = { backgroundColor: color, boxShadow: shadow } as ViewStyle;
  const cap = (at: number): ViewStyle => ({
    ...fill,
    position: "absolute",
    top: 0,
    left: at,
    width: height,
    height,
    borderRadius: half,
  });
  const middle: ViewStyle = { ...fill, position: "absolute", top: 0, left: 0, width: MID, height };
  const settle = { spring: SPRING.settle, moving };
  return (
    <View
      aria-hidden
      style={{ position: "absolute", top: 0, left: 0, width: 0, height, pointerEvents: "none" }}
    >
      <SpringView x={left} spring={leftSpring} moving={moving} style={anchor}>
        <View style={cap(0)} />
        <SpringView {...stretchTo(half, reach, MID)} {...settle} style={middle} />
      </SpringView>
      <SpringView x={right} spring={rightSpring} moving={moving} style={anchor}>
        <View style={cap(-height)} />
        <SpringView {...stretchTo(-half - reach, reach, MID)} {...settle} style={middle} />
      </SpringView>
    </View>
  );
}
