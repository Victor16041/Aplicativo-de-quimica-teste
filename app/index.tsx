
import { Header } from "@/components/header";
import { router } from "expo-router";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomePage() {

  const visit = () => {
    router.push('/list')
  }

  return (
    <SafeAreaView style={s.wrap}>
      <Header image={require('@/assets/images/preto.png')}/>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={s.body}>
          <Text style={s.title}>Distribuidora de Produtos Químicos</Text>
          <Text style={s.price}>Loja</Text>
        </View>
        <View style={s.body2}>
          <Image
            style={s.shirt}
            source={require("../assets/images/cu.jpg")}
          />
        </View>
        <View style={s.body2}>
          <TouchableOpacity style={s.btn} onPress={visit}>
            <Text style={s.btnText}>Entrar na loja</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  wrap: {
    flex: 1,
  },
  body: {
    backgroundColor: "#090909",
    gap: 25,
  },
  body2: {
    alignItems: "center",
    padding: 10,
    backgroundColor: "#090909",
  },
  btnText: {
    color: "#ffffff",
    fontSize: 22,
  },
  btn: {
    shadowColor: "#0000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.44,
    shadowRadius: 10.32,

    elevation: 16,
    backgroundColor: "#000000",
    width: 200,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#ffffff",
    borderRadius: 999,
  },
  title: {
    fontWeight: "bold",
    fontSize: 30,
    textAlign: "center",
    padding: 20,
    color: "#ffffff",
  },
  price: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 30,
    paddingBottom: 15,
  },
  shirt: {
    width: 230,
    height: 230,
    borderRadius: 20,
  },
});
