import { useId } from "react";
import { View } from "react-native";
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop } from "react-native-svg";
import { climbGeometry, spectrumAt } from "../progress-art";
import { type RankStep, semantic, spectrum } from "../tokens/colors";
import { RankEmblem } from "./rank-emblem";
import { Text } from "./text";

/** The chart's height, to hold its place while it loads; its width is the parent's to give. */
export const CLIMB_HEIGHT = 190;
/** A rung not yet reached keeps its emblem, quieter, so the ladder shows what each one looks like. */
const UNREACHED = 0.5;
/** "You are here": a 5px dot with a 2px white edge. */
const DOT = { r: 5, edge: 2 } as const;
/** A name's line: `sm`, centred on its guide line. */
const NAME_LINE = 18;

/**
 * Where the member stands on the six-rung ladder (`climbGeometry` in progress-art.ts), not a
 * history: dotted guide lines Beginner to Master, each with the rung's emblem and name at the right
 * (the emblem at full strength once reached and at half strength until then, so the ladder shows
 * what each rung looks like), and the spectrum rising from the bottom left to
 * "you are here" on the member's line plus `fraction` of the way to the next, with the
 * percentage over it (none at Master). One image to assistive tech, named `accessibilityLabel`
 * (the rank sentence).
 */
export function ClimbChart({
  step,
  fraction,
  names,
  rankKeys,
  width,
  accessibilityLabel,
}: {
  step: RankStep;
  /** 0 to 1: how far the member is from this rung to the next. */
  fraction: number;
  /** The six rungs' names, Beginner first (`/api/ranks`). */
  names: readonly string[];
  /** The six rungs' permanent keys in the same order, which their emblems are keyed by. */
  rankKeys: readonly string[];
  width: number;
  accessibilityLabel: string;
}) {
  const id = `climb${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const g = climbGeometry(step, fraction, width, CLIMB_HEIGHT);
  const fill = `url(#${id})`;
  const reached = spectrumAt(g.share);
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={{ width, height: CLIMB_HEIGHT }}
    >
      <View aria-hidden style={{ position: "absolute", top: 0, left: 0 }}>
        <Svg width={width} height={CLIMB_HEIGHT} viewBox={`0 0 ${width} ${CLIMB_HEIGHT}`}>
          <Defs>
            <LinearGradient
              id={id}
              x1="0"
              y1={g.bottom}
              x2="0"
              y2={g.top}
              gradientUnits="userSpaceOnUse"
            >
              {spectrum.map((s) => (
                <Stop key={s.at} offset={s.at / 100} stopColor={s.color} />
              ))}
            </LinearGradient>
          </Defs>
          {g.lines.map((l) => (
            <Line
              key={l.step}
              x1={g.x0}
              x2={g.lineEnd}
              y1={l.y}
              y2={l.y}
              stroke={semantic["line-strong"]}
              strokeWidth={1}
              strokeDasharray="2 4"
            />
          ))}
          <Path d={g.area} fill={fill} fillOpacity={0.55} />
          <Path d={g.curve} fill="none" stroke={fill} strokeWidth={2} strokeLinecap="round" />
          <Circle
            cx={g.point.x}
            cy={g.point.y}
            r={DOT.r}
            fill={reached}
            stroke={semantic.surface}
            strokeWidth={DOT.edge}
          />
        </Svg>
      </View>
      {g.lines.map((l) => (
        <View
          key={l.step}
          aria-hidden
          style={{
            position: "absolute",
            left: g.markerX - g.emblem / 2,
            top: l.y - g.emblem / 2,
            opacity: l.reached ? 1 : UNREACHED,
          }}
        >
          <RankEmblem rank={rankKeys[l.step - 1]} size={g.emblem} />
        </View>
      ))}
      {g.lines.map((l) => {
        const mine = l.step === step;
        return (
          <Text
            key={l.step}
            variant="body-sm"
            tone={mine ? "default" : "muted"}
            numberOfLines={1}
            className={mine ? "font-body-bold" : undefined}
            style={{
              position: "absolute",
              left: g.nameX,
              right: 0,
              top: l.y - NAME_LINE / 2,
            }}
          >
            {names[l.step - 1] ?? ""}
          </Text>
        );
      })}
      <View
        className="items-center justify-center rounded-full bg-ink"
        style={{
          position: "absolute",
          left: g.here.x,
          top: g.here.y,
          width: g.here.width,
          height: g.here.height,
        }}
      >
        <Text variant="label" size="xs" tone="inverse">
          You are here
        </Text>
      </View>
      {g.pct ? (
        <Text
          className="font-display-bold text-[15px] leading-[20px]"
          style={{ position: "absolute", right: g.pct.right, top: g.pct.y }}
        >
          {`${g.pct.value}%`}
        </Text>
      ) : null}
    </View>
  );
}
