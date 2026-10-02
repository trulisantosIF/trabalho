import HeaderButton from "@/components/HeaderButton";
import { auth } from "@/FirebaseConfig";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, Tabs } from "expo-router";
import { getAuth } from "firebase/auth";

export default function TabsLayout() {
  getAuth().onAuthStateChanged((user)=>{
    if(!user) router.replace('/');
  });

  return (
  <Tabs screenOptions={{
    tabBarActiveTintColor: "rgb(35, 117, 3)",
    headerStyle: {backgroundColor: "rgb(87, 87, 87)"}
  }}>
    <Tabs.Screen name = "home" options={{
    headerTitle: "Projeto LPIII",
    tabBarIcon: ({focused, color}) =>(<Ionicons name = {focused ? "home-sharp": "home-outline"}
    color = {color}
    size = {24}/>),
    headerLeft: () => <></>,
    headerRight: () => <HeaderButton label="Sair" theme='primary' onPress={()=> auth.signOut()}/>}}/>
    
    
    <Tabs.Screen name = "about" options={{
    tabBarIcon: ({focused, color}) =>(<Ionicons name = {focused ? 'book-sharp': 'book-outline'}
    color = {color}
    size = {24}/>),
    }}/>
    <Tabs.Screen name = "not-found"options={{}}/>


    <Tabs.Screen name = "save" options={{
    headerTitle: "Projeto LPIII",
    tabBarIcon: ({focused, color}) =>(<Ionicons name = {focused ? "home-sharp": "home-outline"}
    color = {color}
    size = {24}/>),
    headerLeft: () => <></>,
    headerRight: () => <HeaderButton label="Sair" theme='primary' onPress={()=> auth.signOut()}/>}}/>
  </Tabs >
  );

  
}

  

