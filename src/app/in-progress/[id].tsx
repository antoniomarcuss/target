import { router, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { PageHeader } from "../componentes/PageHeader";
import { Button } from "../componentes/Button";
import { Progress } from "../componentes/Progress";
import { Transaction, TransactionProps } from "../componentes/Transactions";
import { List } from "../componentes/List";
import { Separator } from "../componentes/Separator";
import { colors } from "../../theme/colors";
import { TransactionTypes } from "../../utils/TransactionTypes";

const details = {
  current: "R$ 580.00",
  target: "R$ 1790.00",
  percentage: 50,
};

const transaction: TransactionProps[] = [
  {
    id: "1",
    value: "R$ 20,00",
    date: "12/04/25",
    type: TransactionTypes.Output,
  },
  {
    id: "2",
    value: "R$ 300,00",
    date: "12/04/25",
    description: "CDB de 110% no banco XPTO",
    type: TransactionTypes.Input,
  },
];
export default function InProgress() {
  const params = useLocalSearchParams<{ id: string }>();

  return (
    <View className="flex flex-col justify-between min-h-full   container">
      <View>
        <PageHeader
          title={"Apple Watch"}
          rightButton={{
            icon: "edit",
            onPress: () => console.log("clicou"),
          }}
        />
        <Progress data={details} />
        <List
          title="Transações"
          data={transaction}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Transaction data={item} onRemove={() => {}} />
          )}
          ItemSeparatorComponent={() => <Separator color={colors.gray[400]} />}
          empetyMessage="Nenhuma transação. Toque em nova transação para guardar seu primeiro dinheiro aqui."
          containerStyle={{ paddingVertical: 40 }}
        />
      </View>

      <View className="  mb-6 ">
        <Button
          title="Nova transação"
          onPress={() =>
            router.push({
              pathname: "/transaction/[id]",
              params: { id: params.id || "" },
            })
          }
        />
      </View>
    </View>
  );
}
