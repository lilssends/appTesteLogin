import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Bora Bill....Vamo Trabaia!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  text:{
    fontSize:60,
    fontWeight:'bold',
    color:'#000',
    textAlign:'center',
    margin:10,
    padding:10,
    borderWidth:4,
    borderColor:'#1313c1ff',
    borderRadius:10,
    backgroundColor:'#c5bfbfff',
    shadowColor:'#676f4bff',
    shadowOffset:{width:6,height:10},
    shadowOpacity:0.55,
    shadowRadius:3.84,
    elevation:5,
  }
});
