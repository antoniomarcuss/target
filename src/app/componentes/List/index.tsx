import {
  FlatList,
  FlatListProps,
  StyleProp,
  Text,
  View,
  ViewStyle,
} from "react-native";
import { colors } from "../../../theme/colors";
import { Separator } from "../Separator";

type Props<T> = FlatListProps<T> & {
  title: string;
  empetyMessage?: string;
  containerStyle?: StyleProp<ViewStyle>;
};

export function List<T>({
  title,
  empetyMessage,
  containerStyle,
  data,
  renderItem,
  ...rest
}: Props<T>) {
  return (
    <View style={[containerStyle]} className=" mt-4">
      <Text className="font-medium text-xl mb-4">{title}</Text>
      <Separator color={colors.gray["400"]} />
      <FlatList
        data={data}
        renderItem={renderItem}
        {...rest}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <Text className="text-center text-gray-500 flex mt-3 font-medium">
            {empetyMessage}
          </Text>
        )}
      />
    </View>
  );
}
