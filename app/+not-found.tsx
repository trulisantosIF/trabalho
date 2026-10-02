import { Link, Stack } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <>
    <Stack.Screen options = {{title: "Oops! Página não encontrada!"}}/>
    <View style={styles.container}>
        <Link href="/" style={styles.button}>
          Go back to Home screen!
        </Link>
      </View>
    </>
  );
}

  const styles = StyleSheet.create({
    container:{
      flex: 1,
      justifyContent:"center",
      alignItems: "center",
      backgroundColor: "rgb(39, 39, 39)", 
    },
    text:{
      color: "rgb(255, 255, 255)",
    },
    link:{
      fontSize: 20,
      textDecorationLine: "underline",
      color: "rgb(0, 67, 112)"
    },
    button: {
    fontSize: 20,
    textDecorationLine: 'underline',
    color: '#00ff22',
  },
  })

