import { View, Text, StyleSheet, ImageBackground, Image } from "react-native";
import { Ionicons } from '@expo/vector-icons'

import perfil from '../assets/lucao.png'

export default function Perfil() {
    return (
        <View style={styles.container}>
            <View style={styles.header} >
                <Image source={perfil} 
                style={styles.avatar} 
                />
                <Text style={styles.nome}>Angelo Polli Bernardi</Text>
                <Text style={styles.curso}>Analise e Desenvolvimento de Sistemas</Text>
            </View>
            <View style={styles.conteudo}>
                <Text style={styles.titulo}>Meu desempenho</Text>
            <View>
                
            </View>
            <Ionicons name='book-outline' size={30} color={'#0f62fe'} />
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f6f8'
    },
    header:{
        alignItems: 'center',
        backgroundColor:'#c8003c',
        paddingVertical: 40,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,

    },

    avatar:{
        width: 110,
        height: 110,
        borderRadius: 65,
        marginBottom: 10
    },

    nome:{
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold'
    },

    curso:{
        color: '#EAEAEAEA',
        fontSize: 15,
        margin: 15

    },

    conteudo:{
        flex: 1,
        padding: 20
    },
    
    titulo:{
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 15
    }

})
