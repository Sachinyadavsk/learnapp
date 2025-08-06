import { Link, Stack } from 'expo-router';
import { View, Text, StyleSheet, Image } from 'react-native';

// function LogoTitle() {
//   return (
//     <Image style={styles.image} source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} />
//   );
// }

export default function Home() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{
        title: 'My Home',
        headerStyle: { backgroundColor: 'blue' },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }} />
      <Text>Home</Text>
      <Link href={{ pathname: '/details', params: { name: 'Profile' } }}>Go to details</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  image:{
    width:50,
    height:50,
  },
})