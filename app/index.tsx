import { router } from 'expo-router'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { useState } from 'react'
import { SafeAreaView, StyleSheet, Text, TextInput } from 'react-native'
import { auth } from '../FirebaseConfig'
import Button from '../components/Button'

const index = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');




    const signIn = async () => {
        try {
            const user = await signInWithEmailAndPassword(auth, email, password)
            if (user) router.replace('/(tabs)/home');
        } catch (error: any) {
            console.log(error)
            alert('Falha ao logar: ' + error.message);
        }
    }


    const signUp = async () => {
        try {
            const user = await createUserWithEmailAndPassword(auth, email, password)
            if (user) router.replace('/(tabs)/home')
        } catch (error: any) {
            console.log(error)
            alert('Falha ao criar conta: ' + error.message);
        }


    }

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Login</Text>
            <TextInput style={styles.textInput} placeholder="email" value={email} onChangeText={setEmail} />
            <TextInput style={styles.textInput} placeholder="senha" value={password} onChangeText={setPassword}
                secureTextEntry />
            <Button label='Logar' theme='primary' onPress={signIn} />
            <Button label='Criar conta' onPress={signUp} />

        </SafeAreaView>
    )
}

export default index


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#25292e",
  },
  title: {
    fontSize: 28,
    marginBottom: 40,
    color: 'rgb(20, 119, 0)',
    flex:0.1
  },
  textInput: {
    backgroundColor: '#6d6d6d',
    borderColor: '#E8EAF6',
    borderWidth: 2,
    borderRadius: 15,
    marginVertical: 15,
    paddingHorizontal: 25,
    fontSize: 16,
    color: '#ffffff',
    width: 320,
    height: 68,
   
  },
});

