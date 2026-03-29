import { MaterialIcons } from "@expo/vector-icons";

import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";

export type TargetProps = {
  id?: string;
  name: string;
  percentage: string;
  current: string;
  target: string;
};

type Props = TouchableOpacityProps & {
  data: TargetProps;
};

export function Target({ data, ...rest }: Props) {
  return (
    <TouchableOpacity
      className="flex  flex-row justify-between items-center  w-full py-4"
      {...rest}
    >
      <View className="flex   ">
        <Text className="text-lg  font-medium  " numberOfLines={1}>
          {data.name}
        </Text>
        <Text className=" font-regular text-gray-500">
          {data.percentage} • {data.current} de {data.target}
        </Text>
      </View>
      <MaterialIcons name="chevron-right" size={20} />
    </TouchableOpacity>
  );
}
