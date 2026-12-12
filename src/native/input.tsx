import { TextInput, type TextInputProps, View } from "react-native";
import { semantic } from "../tokens/colors";
import { cn } from "./cn";
import { Text } from "./text";

export function Input({
  label,
  helper,
  className,
  multiline,
  accessibilityLabel,
  ...props
}: TextInputProps & { label?: string; helper?: string; className?: string }) {
  return (
    <View className={className}>
      {label ? (
        <Text variant="label" className="mb-2">
          {label}
        </Text>
      ) : null}
      <TextInput
        accessibilityLabel={accessibilityLabel ?? label}
        className={cn(
          "rounded-md border border-line-input bg-surface px-3 py-2 font-body text-base text-ink focus:border-focus focus:ring-1 focus:ring-inset focus:ring-focus",
          multiline && "min-h-[120px]",
        )}
        placeholderTextColor={semantic["ink-muted"]}
        multiline={multiline}
        textAlignVertical={multiline ? "top" : "center"}
        {...props}
      />
      {helper ? (
        <Text variant="caption" className="mt-1">
          {helper}
        </Text>
      ) : null}
    </View>
  );
}
