import { Text, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export type SummaryProps = {
  label: string;
  value: string;
};

type Props = {
  data: SummaryProps;
  icon: {
    name: keyof typeof MaterialIcons.glyphMap;
    color: string;
  };
  isLeft?: boolean;
};

export function Summary({ data, icon, isLeft = false }: Props) {
  return (
    <View className="mt-5">
      <View
        className={`flex flex-row gap-3 items-end  ${isLeft && "justify-end"}`}
      >
        <MaterialIcons name={icon.name} size={16} color={icon.color} />
        <Text className="  text-gray-400/80 font-regular text-label">
          {data.label}
        </Text>
      </View>
      <Text className="text-white font-regular text-[18px]">{data.value}</Text>
    </View>
  );
}
