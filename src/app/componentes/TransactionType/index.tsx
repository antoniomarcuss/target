import { MaterialIcons } from "@expo/vector-icons";
import {
  ColorValue,
  Pressable,
  PressableProps,
  Text,
  View,
} from "react-native";
import { colors } from "../../../theme/colors";
import { TransactionTypes } from "../../../utils/TransactionTypes";
import { Options } from "./options";

type Props = {
  selected: TransactionTypes;
  onchange: (type: TransactionTypes) => void;
};

export function TransactionType({ selected, onchange }: Props) {
  return (
    <View className="flex  flex-row mt-8  bg-gray-100 text-gray-500">
      <Options
        icon="arrow-upward"
        title="Guardar"
        isSelected={selected === TransactionTypes.Input}
        selectedColor={colors.blue[500]}
        onPress={() => onchange(TransactionTypes.Input)}
      />
      <Options
        icon="arrow-downward"
        title="Resgatar"
        isSelected={selected === TransactionTypes.Output}
        selectedColor={colors.red[400]}
        onPress={() => onchange(TransactionTypes.Output)}
      />
    </View>
  );
}
