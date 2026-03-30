import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { TransactionTypes } from "../../../utils/TransactionTypes";
import { colors } from "../../../theme/colors";

export type TransactionProps = {
  id: string;
  value: string;
  date: string;
  description?: string;
  type: TransactionTypes;
};

type Props = {
  data: TransactionProps;
  onRemove: () => void;
};

export function Transaction({ data, onRemove }: Props) {
  return (
    <View className="flex flex-row  items-center justify-between gap-2 my-5">
      <View className="flex flex-row  items-center  gap-2">
        <MaterialIcons
          size={20}
          name={
            data.type === TransactionTypes.Input
              ? "arrow-upward"
              : "arrow-downward"
          }
          color={
            data.type === TransactionTypes.Input
              ? colors.blue[500]
              : colors.red[400]
          }
        />
        <View>
          <Text className="font-medium text-lg">{data.value}</Text>
          <View className="flex flex-row">
            <Text className="label ">
              {data.date} • {data.description && `${data.description}`}
            </Text>
          </View>
        </View>
      </View>

      <TouchableOpacity activeOpacity={0.8} onPress={onRemove}>
        <MaterialIcons name="close" size={18} color={colors.gray[500]} />
      </TouchableOpacity>
    </View>
  );
}
