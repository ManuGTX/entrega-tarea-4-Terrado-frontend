import { AntDesign, FontAwesome, Fontisto, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen 
      name="index" 
      options={{ 
        title: "Tarjetas", 
        tabBarIcon: ({ color, size }) => (
            <Ionicons name="albums" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen 
      name="contador" 
      options={{ 
        title: "Contador", 
        tabBarIcon: ({ color, size }) => (
            <Fontisto name="stopwatch" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen 
      name="profile" 
      options={{ 
        title: "Profile", 
        tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen 
      name="galeria" 
      options={{ 
        title: "Galeria", 
        tabBarIcon: ({ color, size }) => (
            <AntDesign name="unordered-list" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

/*<Stack>
        <Stack.Screen name="index"/>
      </Stack>
*/