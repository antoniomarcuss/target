import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { colors } from "../../../theme/colors";

export type PageHeader = {
  title: string;
  subtitle?: string;
  rightButton?: {
    onPress: () => void;
    icon: keyof typeof MaterialIcons.glyphMap;
  };
};

export function PageHeader({ title, subtitle, rightButton }: PageHeader) {
  return (
    <View className=" w-full pt-10 ">
      <View className="flex flex-row justify-between items-center">
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.back()}
          className="p-2 -ml-2"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialIcons name="arrow-back" size={32} color={colors.black} />
        </TouchableOpacity>
        {rightButton && (
          <TouchableOpacity
            onPress={rightButton.onPress}
            className="p-2 -mr-2"
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            activeOpacity={0.7}
          >
            <MaterialIcons
              name={rightButton.icon}
              size={24}
              color={colors.gray["500"]}
            />
          </TouchableOpacity>
        )}
      </View>

      <Text className="text-2xl font-bold mt-6 ">{title}</Text>
      <Text className="font-regular text-gray-500 mt-2">{subtitle}</Text>
    </View>
  );
}
