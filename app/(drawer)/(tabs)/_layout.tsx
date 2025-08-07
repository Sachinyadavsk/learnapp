import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{tabBarActiveTintColor:'blue'}}>
      <Tabs.Screen name="index" options={{
        title:'Home',
        tabBarIcon:({color}) =><FontAwesome size={22} name="home" color={color}/>
      }} />
      <Tabs.Screen name="settings" options={{
        title:'Settings',
      tabBarIcon:({color}) =><FontAwesome size={22} name="cog" color={color}/>
      }} />
      <Tabs.Screen name="details" options={{
        title:'profile',
      tabBarIcon:({color}) =><FontAwesome size={22} name="user" color={color}/>
      }} />
    </Tabs>
  );
}
