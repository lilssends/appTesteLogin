import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Tela2() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Você é maluco! Eu te falei, volta para a Home!</Text>
            <Link href="/" style= {styles.link}>Voltar para Home</Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },

    text: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        margin: 10,
        padding: 10,
        borderWidth: 2,
        borderColor: '#1313c1ff',   
        borderRadius: 10,
        backgroundColor: '#c5bfbfff',
        shadowColor: '#676f4bff',
        shadowOffset: { width: 6, height: 10 },
    },

    link: {
        fontSize: 20,
        color: '#1e90ff',
        marginTop: 20,
        textDecorationLine: 'underline',
    },
});