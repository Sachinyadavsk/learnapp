import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{flex:1}}>
      <Drawer>
        <Drawer.Screen name="(tabs)" options={{title:"Home"}} />
        <Drawer.Screen name="details" />
        <Drawer.Screen name="settings" />
      </Drawer>
    </GestureHandlerRootView>
    
  );
}
