import { MaterialIcons } from "@expo/vector-icons";
import { ColorValue, Pressable, PressableProps, Text } from "react-native";
import { colors } from "../../../theme/colors";

type Props = PressableProps & {
  title: string;
  isSelected: boolean;
  icon: keyof typeof MaterialIcons.glyphMap;
  selectedColor: ColorValue;
};

export function Options({
  title,
  isSelected,
  icon,
  selectedColor,
  ...rest
}: Props) {
  return (
    <Pressable
      className="flex-row flex-1 items-center justify-center gap-3 p-3 rounded-lg  "
      style={isSelected && { backgroundColor: selectedColor }}
      {...rest}
    >
      <MaterialIcons
        name={icon}
        size={24}
        color={isSelected ? colors.white : colors.gray[500]}
      />

      <Text
        className="font-medium text-base "
        style={{ color: isSelected ? colors.white : colors.gray[500] }}
      >
        {title}
      </Text>
    </Pressable>
  );
}
