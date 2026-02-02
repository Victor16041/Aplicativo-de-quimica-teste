import { Image } from 'expo-image'
import { StyleSheet, Text, View } from "react-native"

export const Item = ({ name, symbol, atomic_number, state, image }: { name: string, symbol: string, atomic_number: number, state: string, image: string }) => {
    return (
        <View style={s.itemList}>
            <Image style={s.imageStyle} source={image} />
            <Text style={s.txt}>{name}</Text>
            <Text style={s.txt2}>Símbolo: {symbol}</Text>
            <Text style={s.txt3}>Número Atômico: {atomic_number}</Text>
            <Text style={s.txt3}>Estado: {state}</Text>
        </View>
    )
}

const s = StyleSheet.create({
    itemList: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
        backgroundColor: '#8d8d8d',
        margin: 10,
        height: 80,
        paddingHorizontal: 10,
        borderRadius: 5,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.34,
        shadowRadius: 6.27,
        elevation: 10,
    },
    imageStyle: {
        width: 70,
        height: 70,
        borderRadius: '0%',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.34,
        shadowRadius: 6.27,
        elevation: 10,
    },
    txt: {
        color: '#000000',
        fontSize: 18,
        fontWeight: 'bold',
        textShadowColor: 'rgba(0, 0, 0, 0.75)', 
        textShadowOffset: { width: -2, height: 2 }, 
        textShadowRadius: 10, 
    },
    txt2: {
        color: '#000000',
        fontSize: 18,
        fontWeight: 'bold',
        textShadowColor: 'rgba(0, 0, 0, 0.75)', 
        textShadowOffset: { width: -2, height: 2 }, 
        textShadowRadius: 10, 
    },
    txt3: {
        color: '#000000',
        fontSize: 18,
        fontWeight: 'bold',
        textShadowColor: 'rgba(0, 0, 0, 0.75)', 
        textShadowOffset: { width: -2, height: 2 }, 
        textShadowRadius: 10, 
    }
})