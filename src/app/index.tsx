import { StatusBar, View } from "react-native";
import { HomeHeader } from "./componentes/HomeHeader";
import { Target } from "./componentes/Target";
import { Separator } from "./componentes/Separator";
import { colors } from "../theme/colors";
import { List } from "./componentes/List";
import { Button } from "./componentes/Button";
import { router } from "expo-router";

const summary = {
  total: "2.680,00",
  input: { label: "Entradas", value: "R$ 6,184.90" },
  output: { label: "Saídas", value: "-R$ 883.65" },
};

const targets = [
  {
    id: "1",
    name: "Apple Watch",
    percentage: "50%",
    current: " R$ 580,00",
    target: "R$ 1.790,00",
  },
  {
    id: "2",
    name: "Comprar uma cadeira ergonômica",
    percentage: "74%",
    current: " R$ 900,00",
    target: "R$ 1.200,00",
  },
  {
    id: "3",
    name: "Fazer uma viagem para o Rio de Janeiro",
    percentage: "75%",
    current: " R$ 1.000,00",
    target: "R$ 3.000,00",
  },
];
export default function Index() {
  return (
    <View className="flex justify-between  min-h-full">
      <View>
        <StatusBar barStyle={"light-content"} />
        <HomeHeader data={summary} />
        <List
          data={targets}
          title="Metas"
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Target
              data={item}
              onPress={() =>
                router.push({
                  pathname: "/in-progress/[id]",
                  params: { id: item.id },
                })
              }
            />
          )}
          ItemSeparatorComponent={() => <Separator color={colors.gray[200]} />}
          empetyMessage="Nenhuma meta cadastrada. Toque em nova meta para criar"
          containerStyle={{ paddingHorizontal: 24 }}
        />
      </View>
      <View className=" w-full container flex items-center mb-6 ">
        <Button
          title="Nova meta "
          onPress={() => {
            requestAnimationFrame(() => {
              router.push("/target");
            });
          }}
        />
      </View>
    </View>
  );
}
