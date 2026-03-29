import { ColorValue, View } from "react-native";

export function Separator({ color }: { color: ColorValue }) {
  return <View className="h-[1px]" style={{ backgroundColor: color }} />;
}
