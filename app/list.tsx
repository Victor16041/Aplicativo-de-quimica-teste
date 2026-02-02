import dados from '@/assets/constants/mock';
import { Header } from "@/components/header";
import { Item } from "@/components/item";
import { router } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function List() {

    const voltar = () => {
        router.push('/')
    }

    return (
     <>
        <Header image={require('@/assets/images/header.jpg')} />
            <View>
                <TouchableOpacity onPress={voltar}>
                    <Text style={s.backBtn}>🔙</Text>
                </TouchableOpacity>
            </View>
        
        <SafeAreaView style={s.wrapList}>
                <FlatList data={dados} renderItem={({ item }) => (
                    <Item name={item.nome} image={item.imagem} symbol={item.simbolo} atomic_number={item.numero_atomico} state={item.estado} />
                )}>
                </FlatList>
        </SafeAreaView>
        </>
    )
}

const s = StyleSheet.create({
    wrapList:{
        flex: 1
    },
    backBtn: {
        fontSize: 40,
        position: 'absolute',
        top: -250
    }
})